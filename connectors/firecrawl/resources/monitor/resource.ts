import { z } from "zod";
import { defineResource, Unit } from "@shared/core";
import { zMonitorBody } from "../../schema/monitors.ts";

/**
 * firecrawl/monitor - a recurring check owned by this workspace. The
 * externalId is Firecrawl's monitor id.
 *
 * USAGE (design D39): one ESTIMATED line, the credits its checks consumed.
 * Firecrawl prices a monitor as nothing but its checks, and every finished
 * check reports `actualCredits`, so the meter is the sum over the checks
 * that FINISHED in the window: a check still running at the boundary lands
 * whole in the next one. Checks list newest first and never overlap
 * (https://docs.firecrawl.dev/features/monitoring), so the first one that
 * finished before the window ends the walk.
 *
 * The clock is a CALENDAR day for two reasons: a five-minute schedule can
 * spend a lot, so it settles often; and deleting a monitor deletes the
 * history the release-tail read would need, so `release` has to settle the
 * last period itself, and a UTC midnight is a boundary it can know.
 */
export default defineResource({
    slug: "monitor",
    meta: {
        displayName: "Web Monitor",
        summary: "A scheduled web check, billed for the credits it uses.",
        description: "A Firecrawl monitor owned by this workspace: it " +
            "checks pages, a site or web searches on a schedule until it " +
            "is paused or released. Each check bills the scrapes, crawled " +
            "pages or searches it ran, plus 1 credit per change judged.",
        docsUrl: "https://docs.firecrawl.dev/features/monitoring",
    },
    data: z.strictObject({
        name: z.string(),
        cron: z.string().optional(),
        timezone: z.string().optional(),
    }),
    inputs: { create: zMonitorBody },
    usage: {
        period: { unit: "DAY", count: 1, anchor: "CALENDAR" },
        lines: {
            checks: {
                price: {
                    unit: Unit.CREDIT,
                    consumes: { credit: "default", amount: 1 },
                },
            },
        },
    },
    reconcileUsage: {
        checks: {
            everyMs: 3_600_000,
            /** Timestamps compare as UTC ISO prefixes, to the second. */
            get: async ({ data, utils }) => {
                const from = data.window.startIso.slice(0, 19);
                const to = data.window.endIso.slice(0, 19);
                let amount = 0;
                for (let offset = 0;; offset += 100) {
                    const res = await utils.http({
                        method: "GET",
                        path: "/v2/monitor/" +
                            encodeURIComponent(data.resource.externalId) +
                            "/checks",
                        queryParams: { limit: "100", offset: String(offset) },
                    });
                    const checks = utils.json.optionalGet(res.body, "$.data");
                    if (
                        res.status < 200 || res.status >= 300 ||
                        !Array.isArray(checks)
                    ) {
                        // never "$0": settle late instead
                        throw new Error(
                            "firecrawl monitor checks read failed with HTTP " +
                                res.status,
                        );
                    }
                    for (const check of checks) {
                        const at = utils.json.optionalGet(
                            check,
                            "$.finishedAt",
                        );
                        if (typeof at !== "string") continue;
                        if (at.slice(0, 19) < from) {
                            return { consumes: { credit: "default", amount } };
                        }
                        if (at.slice(0, 19) < to) {
                            amount += Number(
                                utils.json.optionalGet(
                                    check,
                                    "$.actualCredits",
                                ) ?? 0,
                            );
                        }
                    }
                    if (checks.length < 100) {
                        return { consumes: { credit: "default", amount } };
                    }
                }
            },
        },
    },
    lifecycle: {
        /** A paused monitor is still owned. 404 or `deleted` means gone; any
         *  other non-2xx throws so the check retries. */
        verify: async ({ data, utils }) => {
            const res = await utils.http({
                method: "GET",
                path: "/v2/monitor/" +
                    encodeURIComponent(data.resource.externalId),
            });
            if (res.status === 404) {
                return { active: false, inactiveReason: "http_404" };
            }
            if (res.status < 200 || res.status >= 300) {
                throw new Error(
                    "firecrawl monitor verify failed with HTTP " + res.status,
                );
            }
            return utils.json.optionalGet(res.body, "$.data.status") ===
                    "deleted"
                ? { active: false, inactiveReason: "deleted" }
                : { active: true };
        },
        /**
         * Pause (no new checks), settle today, delete. The order matters:
         * the history goes with the monitor, so today's credits are read
         * first and returned as the settled usage. "Today" is the UTC day
         * of Firecrawl's own Date header, the resource's settle clock. A
         * check still running has no final cost yet, so it throws and the
         * host retries against the paused monitor.
         */
        release: async ({ data, utils }) => {
            const path = "/v2/monitor/" +
                encodeURIComponent(data.resource.externalId);
            const paused = await utils.http({
                method: "PATCH",
                path,
                body: { status: "paused" },
            });
            if (paused.status === 404) return { released: true };
            const date = /(\d{2}) (\w{3}) (\d{4})/.exec(
                paused.headers.date ?? "",
            );
            if (paused.status < 200 || paused.status >= 300 || date === null) {
                throw new Error(
                    "firecrawl monitor pause failed with HTTP " +
                        paused.status,
                );
            }
            const month = "JanFebMarAprMayJunJulAugSepOctNovDec"
                        .indexOf(date[2]) / 3 + 1;
            const today = date[3] + "-" + String(month).padStart(2, "0") +
                "-" + date[1];
            let amount = 0;
            let done = false;
            for (let offset = 0; !done; offset += 100) {
                const res = await utils.http({
                    method: "GET",
                    path: path + "/checks",
                    queryParams: { limit: "100", offset: String(offset) },
                });
                const checks = utils.json.optionalGet(res.body, "$.data");
                if (
                    res.status < 200 || res.status >= 300 ||
                    !Array.isArray(checks)
                ) {
                    throw new Error(
                        "firecrawl monitor checks read failed with HTTP " +
                            res.status,
                    );
                }
                done = checks.length < 100;
                for (const check of checks) {
                    const status = utils.json.optionalGet(check, "$.status");
                    if (status === "queued" || status === "running") {
                        throw new Error(
                            "firecrawl monitor has a check still " + status,
                        );
                    }
                    const at = utils.json.optionalGet(check, "$.finishedAt");
                    if (typeof at !== "string") continue;
                    if (at.slice(0, 10) < today) {
                        done = true;
                        break;
                    }
                    amount += Number(
                        utils.json.optionalGet(check, "$.actualCredits") ?? 0,
                    );
                }
            }
            const gone = await utils.http({ method: "DELETE", path });
            if (
                !(gone.status >= 200 && gone.status < 300) &&
                gone.status !== 404
            ) {
                throw new Error(
                    "firecrawl monitor delete failed with HTTP " + gone.status,
                );
            }
            return {
                released: true,
                settledUsage: { checks: { credit: "default", amount } },
            };
        },
    },
});
