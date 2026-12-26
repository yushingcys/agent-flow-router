import { z } from "zod";
import { defineResource, Unit } from "@shared/core";

/**
 * e2b/sandbox - a cloud sandbox owned by this workspace. The externalId is
 * E2B's `sandboxID`.
 *
 * USAGE: one ESTIMATED line on a one-day clock. E2B has no per-sandbox cost
 * endpoint; it publishes the formula instead (docs.e2b.dev/faq/
 * calculate-sandbox-price): allocated vCPUs and GiB, per second, only while
 * running. The seconds come from the sandbox's own lifecycle events
 * (`GET /events/sandboxes/{id}`): created and resumed start a stretch,
 * paused and killed end it and carry `execution {started_at, vcpu_count,
 * memory_mb, execution_time}`. A stretch without its ending event runs to
 * the end of the window. The clock is a day, not a month, because usage is
 * charged in arrears and a forgotten sandbox costs about $2.60 a day.
 */
export default defineResource({
    slug: "sandbox",
    meta: {
        displayName: "Code Sandbox",
        summary: "An isolated Linux sandbox, billed per second while it runs.",
        description: "An E2B sandbox owned by this workspace: $0.000014 per " +
            "vCPU-second and $0.0000045 per GiB-second of memory while it " +
            "runs, about $0.11 an hour for 2 vCPUs and 512 MB. Paused " +
            "sandboxes are free.",
        docsUrl: "https://docs.e2b.dev/faq/calculate-sandbox-price",
    },
    data: z.strictObject({
        template: z.string(),
        timeoutSeconds: z.number(),
        autoPause: z.boolean(),
        cpuCount: z.number().optional(),
        memoryMB: z.number().optional(),
    }),
    usage: {
        period: { unit: "DAY", count: 1, anchor: "CREATION_TIME" },
        lines: {
            compute: {
                price: {
                    unit: Unit.CREDIT,
                    every: 1,
                    consumes: { credit: "default", amount: 1 },
                },
            },
        },
    },
    reconcileUsage: {
        compute: {
            everyMs: 3_600_000,
            get: async ({ data, utils }) => {
                const $ = utils.json;
                /** ISO UTC to epoch seconds; `Date` is not a global here. */
                const seconds = (iso: string): number => {
                    const m =
                        /^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d):(\d\d(?:\.\d+)?)Z$/
                            .exec(iso);
                    if (m === null) {
                        throw new Error("e2b timestamp is not UTC ISO: " + iso);
                    }
                    const month = Number(m[2]);
                    const year = Number(m[1]) - (month <= 2 ? 1 : 0);
                    const days = 365 * year + Math.floor(year / 4) -
                        Math.floor(year / 100) + Math.floor(year / 400) +
                        Math.floor(
                            (153 * (month + (month > 2 ? -3 : 9)) + 2) / 5,
                        ) + Number(m[3]);
                    return days * 86400 + Number(m[4]) * 3600 +
                        Number(m[5]) * 60 + Number(m[6]);
                };
                const from = seconds(data.window.startIso);
                const to = seconds(data.window.endIso);
                const id = encodeURIComponent(data.resource.externalId);
                const own = data.resource.data as {
                    cpuCount?: number;
                    memoryMB?: number;
                };

                const stretches: Array<{
                    start: number;
                    end: number;
                    cpu?: number;
                    mb?: number;
                }> = [];
                let open: number | undefined;
                let seen = 0;
                // ponytail: every event is read on each tick, 100 a page;
                // start from the last settled event if a sandbox ever
                // pauses thousands of times
                for (let offset = 0;; offset += 100) {
                    const res = await utils.http({
                        method: "GET",
                        path: "/events/sandboxes/" + id,
                        queryParams: {
                            orderAsc: "true",
                            limit: "100",
                            offset: String(offset),
                            types: [
                                "sandbox.lifecycle.created",
                                "sandbox.lifecycle.resumed",
                                "sandbox.lifecycle.paused",
                                "sandbox.lifecycle.killed",
                            ],
                        },
                    });
                    if (
                        res.status < 200 || res.status >= 300 ||
                        !Array.isArray(res.body)
                    ) {
                        throw new Error(
                            "e2b events read failed with HTTP " + res.status,
                        );
                    }
                    for (const event of res.body) {
                        seen++;
                        const type = $.str(event, "$.type");
                        const at = seconds($.str(event, "$.timestamp"));
                        if (
                            type.endsWith("created") || type.endsWith("resumed")
                        ) {
                            open = open ?? at;
                            continue;
                        }
                        const run = $.optionalGet(
                            event,
                            "$.eventData.execution",
                        ) ?? null;
                        const began = $.optionalStr(run, "$.started_at");
                        const lasted = $.optionalNum(run, "$.execution_time");
                        const start = began !== undefined
                            ? seconds(began)
                            : open;
                        if (start !== undefined) {
                            stretches.push({
                                start,
                                end: lasted !== undefined
                                    ? start + lasted / 1000
                                    : at,
                                cpu: $.optionalNum(run, "$.vcpu_count"),
                                mb: $.optionalNum(run, "$.memory_mb"),
                            });
                        }
                        open = undefined;
                    }
                    if (res.body.length < 100) break;
                }
                if (seen === 0) {
                    // too new for its first event, or paused for longer
                    // than events are kept (30 days)
                    const now = await utils.http({
                        method: "GET",
                        path: "/sandboxes/" + id,
                    });
                    if (now.status < 200 || now.status >= 300) {
                        throw new Error(
                            "e2b has no usage record for this sandbox (HTTP " +
                                now.status + ")",
                        );
                    }
                    if ($.optionalStr(now.body, "$.state") === "running") {
                        open = seconds($.str(now.body, "$.startedAt"));
                    }
                }
                if (open !== undefined) {
                    stretches.push({ start: open, end: to });
                }

                const dollars = stretches.map((s) => {
                    const ran = Math.max(
                        0,
                        Math.min(s.end, to) - Math.max(s.start, from),
                    );
                    if (ran === 0) return 0;
                    const cpu = s.cpu ?? own.cpuCount;
                    const mb = s.mb ?? own.memoryMB;
                    if (cpu === undefined || mb === undefined) {
                        throw new Error("e2b sandbox size is unknown");
                    }
                    return ran * (cpu * 0.000014 + mb / 1024 * 0.0000045);
                }).reduce((sum, n) => sum + n, 0);
                return { consumes: { credit: "default", amount: dollars } };
            },
        },
    },
    lifecycle: {
        /** 404 means gone (deleted, or killed at its timeout); any other
         *  non-2xx throws so the check retries instead of concluding. */
        verify: async ({ data, utils }) => {
            const res = await utils.http({
                method: "GET",
                path: "/sandboxes/" +
                    encodeURIComponent(data.resource.externalId),
            });
            if (res.status === 404) {
                return { active: false, inactiveReason: "http_404" };
            }
            if (res.status < 200 || res.status >= 300) {
                throw new Error("e2b verify failed with HTTP " + res.status);
            }
            return { active: true };
        },
        release: async ({ data, utils }) => {
            const res = await utils.http({
                method: "DELETE",
                path: "/sandboxes/" +
                    encodeURIComponent(data.resource.externalId),
            });
            if (
                !(res.status >= 200 && res.status < 300) && res.status !== 404
            ) {
                throw new Error("e2b release failed with HTTP " + res.status);
            }
            return { released: true };
        },
    },
});
