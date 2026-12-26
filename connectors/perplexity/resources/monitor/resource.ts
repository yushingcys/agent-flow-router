import { z } from "zod";
import { defineResource, Unit } from "@shared/core";

/**
 * perplexity/monitor - a scheduled web check owned by this workspace. The
 * externalId is Perplexity's `mon_...` id.
 *
 * USAGE (design D39): one ESTIMATED line on a DAY clock, so a monitor that
 * runs every minute still settles daily. $0.001 per succeeded search run or
 * per page fetched by a succeeded page run; failed and skipped runs are
 * free (https://docs.perplexity.ai/docs/getting-started/pricing, checked
 * 2026-12-25). The meter sums `usage.cost.total_cost` over the runs that
 * FINISHED in the window: a finished run never changes, so each one lands
 * in exactly one period.
 *
 * RELEASE PAUSES, IT DOES NOT DELETE. Deleting a monitor deletes its run
 * history, and the host reads the final window after teardown, so a delete
 * would drop that last charge. A paused monitor runs nothing, costs nothing
 * and does not count against the account's active-monitor limit.
 */
export default defineResource({
    slug: "monitor",
    meta: {
        displayName: "Web Monitor",
        summary: "A scheduled web search or page check, billed per run.",
        description: "A Perplexity monitor owned by this workspace: it runs " +
            "a search, or checks up to 10 pages for text changes, on a " +
            "schedule and records what is new. $0.001 per search run, or per " +
            "page fetched, until it is paused or released.",
        docsUrl: "https://docs.perplexity.ai/docs/monitors/overview",
    },
    data: z.strictObject({
        name: z.string(),
        target_type: z.string(),
    }),
    usage: {
        period: { unit: "DAY", count: 1, anchor: "CREATION_TIME" },
        lines: {
            checks: {
                price: {
                    unit: Unit.RESULT,
                    consumes: { credit: "default", amount: 0.001 },
                },
            },
        },
    },
    reconcileUsage: {
        checks: {
            everyMs: 3_600_000,
            /** Runs come newest first and one at a time, so the walk stops at
             *  the first one that finished before the window. ISO UTC
             *  timestamps compare as text; the vendor's have whole seconds,
             *  and a boundary run falls on the same side of both periods. */
            get: async ({ data, utils }) => {
                const $ = utils.json;
                let total = 0;
                let after = "";
                // 50 pages of 100 cover three days of a run every minute
                for (let page = 0; page < 50; page++) {
                    const res = await utils.http({
                        method: "GET",
                        path: "/v1/monitors/" +
                            encodeURIComponent(data.resource.externalId) +
                            "/runs",
                        queryParams: after === ""
                            ? { limit: "100" }
                            : { limit: "100", after },
                    });
                    const runs = $.optionalGet(res.body, "$.data");
                    if (
                        res.status < 200 || res.status >= 300 ||
                        !Array.isArray(runs)
                    ) {
                        throw new Error(
                            "perplexity monitor runs read failed with HTTP " +
                                res.status,
                        );
                    }
                    let done = $.optionalGet(res.body, "$.has_more") !== true;
                    for (const run of runs) {
                        after = $.optionalStr(run, "$.id") ?? after;
                        const finished = $.optionalStr(run, "$.finished_at");
                        // still queued or running: it bills once it finishes
                        if (finished === undefined) continue;
                        if (finished < data.window.startIso) {
                            done = true;
                            break;
                        }
                        if (finished >= data.window.endIso) continue;
                        total +=
                            $.optionalNum(run, "$.usage.cost.total_cost") ??
                                0;
                    }
                    if (done) {
                        return {
                            consumes: { credit: "default", amount: total },
                        };
                    }
                }
                // never a partial bill: settle late instead
                throw new Error(
                    "perplexity monitor has too many runs to meter",
                );
            },
        },
    },
    lifecycle: {
        /** A paused monitor is alive: its owner can resume it. */
        verify: async ({ data, utils }) => {
            const res = await utils.http({
                method: "GET",
                path: "/v1/monitors/" +
                    encodeURIComponent(data.resource.externalId),
            });
            if (res.status === 404) {
                return { active: false, inactiveReason: "http_404" };
            }
            if (res.status < 200 || res.status >= 300) {
                throw new Error(
                    "perplexity monitor verify failed with HTTP " + res.status,
                );
            }
            return { active: true };
        },
        /** Pause, then wait out a run already in flight: it still finishes
         *  and bills, so the throw has the host retry until it has. Pausing
         *  a paused monitor returns it unchanged; 404 is already gone. */
        release: async ({ data, utils }) => {
            const res = await utils.http({
                method: "POST",
                path: "/v1/monitors/" +
                    encodeURIComponent(data.resource.externalId) + "/pause",
            });
            if (res.status === 404) return { released: true };
            if (res.status < 200 || res.status >= 300) {
                throw new Error(
                    "perplexity monitor release failed with HTTP " + res.status,
                );
            }
            const running = utils.json.optionalStr(
                res.body,
                "$.current_run_id",
            );
            if (running !== undefined) {
                throw new Error(
                    "perplexity monitor is finishing run " + running,
                );
            }
            return { released: true };
        },
        refresh: async ({ data, utils }) => {
            const res = await utils.http({
                method: "GET",
                path: "/v1/monitors/" +
                    encodeURIComponent(data.resource.externalId),
            });
            if (res.status === 404) return { active: false };
            if (res.status < 200 || res.status >= 300) {
                throw new Error(
                    "perplexity monitor refresh failed with HTTP " + res.status,
                );
            }
            return {
                active: true,
                patch: {
                    name: utils.json.optionalStr(res.body, "$.name") ??
                        data.resource.data.name,
                    target_type: utils.json.optionalStr(
                        res.body,
                        "$.targets[0].type",
                    ) ?? data.resource.data.target_type,
                },
            };
        },
    },
});
