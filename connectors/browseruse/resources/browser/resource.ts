import { z } from "zod";
import { defineResource, Unit } from "@shared/core";

/**
 * browseruse/browser - a rented stealth browser. The externalId is the
 * vendor's browser id.
 *
 * USAGE: one ESTIMATED line on a one-day clock. The meter is the browser's
 * own `browserCost + proxyCost` in dollars, which already counts started
 * minutes and refunds unused time. A browser lives 4 hours at most, so its
 * whole cost falls in its first day; a later window reads 0 because the
 * browser finished before it began.
 */
export default defineResource({
    slug: "browser",
    meta: {
        displayName: "Cloud Browser",
        summary:
            "A stealth cloud browser, billed by the minute until it stops.",
        description: "A Browser Use cloud browser owned by this workspace: " +
            "$0.06 per hour by the minute, plus $5 per GB of residential " +
            "proxy traffic ($0.20 per GB without a proxy).",
        docsUrl: "https://docs.browser-use.com/cloud/guides/billing",
    },
    data: z.strictObject({
        timeoutAt: z.string(),
        /** Started behind a residential proxy, whose traffic bill can
         *  arrive after the browser stops. */
        proxied: z.boolean(),
    }),
    usage: {
        period: { unit: "DAY", count: 1, anchor: "CREATION_TIME" },
        lines: {
            metered: {
                price: {
                    unit: Unit.CREDIT,
                    every: 1,
                    consumes: { credit: "default", amount: 1 },
                },
            },
        },
    },
    reconcileUsage: {
        metered: {
            everyMs: 3_600_000,
            get: async ({ data, utils }) => {
                const $ = utils.json;
                const res = await utils.http({
                    method: "GET",
                    path: "/api/v4/browsers/" +
                        encodeURIComponent(data.resource.externalId),
                });
                if (res.status < 200 || res.status >= 300) {
                    throw new Error(
                        "browseruse browser cost read failed with HTTP " +
                            res.status,
                    );
                }
                const finished = $.optionalGet(res.body, "$.finishedAt");
                // both are UTC ISO, so the first 19 characters order them
                const over = typeof finished === "string" &&
                    finished.slice(0, 19) <
                        data.window.startIso.slice(0, 19);
                const cost = Number($.get(res.body, "$.browserCost")) +
                    Number($.get(res.body, "$.proxyCost"));
                if (!Number.isFinite(cost)) {
                    throw new Error("browseruse browser cost is unreadable");
                }
                return {
                    consumes: { credit: "default", amount: over ? 0 : cost },
                };
            },
        },
    },
    lifecycle: {
        /** Stopped is gone: it cannot be started again. */
        verify: async ({ data, utils }) => {
            const res = await utils.http({
                method: "GET",
                path: "/api/v4/browsers/" +
                    encodeURIComponent(data.resource.externalId),
            });
            if (res.status === 404) {
                return { active: false, inactiveReason: "http_404" };
            }
            if (res.status < 200 || res.status >= 300) {
                throw new Error(
                    "browseruse browser verify failed with HTTP " + res.status,
                );
            }
            return utils.json.str(res.body, "$.status") === "stopped"
                ? { active: false, inactiveReason: "stopped" }
                : { active: true };
        },
        /**
         * Stop it if it still runs. The vendor can report a proxied
         * browser's traffic as zero for a while after the stop, and the
         * host reads the meter right after this returns - so for up to 5
         * minutes (by the vendor's own `Date` header) a zero is not
         * believed and the release is retried.
         */
        release: async ({ data, utils }) => {
            const $ = utils.json;
            const path = "/api/v4/browsers/" +
                encodeURIComponent(data.resource.externalId);
            let res = await utils.http({ method: "GET", path });
            if (res.status === 404) return { released: true };
            if ($.optionalStr(res.body, "$.status") === "active") {
                res = await utils.http({
                    method: "PATCH",
                    path,
                    body: { action: "stop" },
                });
            }
            if (
                res.status < 200 || res.status >= 300 ||
                $.str(res.body, "$.status") !== "stopped"
            ) {
                throw new Error(
                    "browseruse browser stop failed with HTTP " + res.status,
                );
            }
            const finished = $.optionalGet(res.body, "$.finishedAt");
            const times = [
                /T(\d\d):(\d\d):(\d\d)/.exec(String(finished)),
                /(\d\d):(\d\d):(\d\d) GMT$/.exec(res.headers.date ?? ""),
            ].map((m) =>
                m === null
                    ? undefined
                    : Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3])
            );
            if (
                data.resource.data.proxied &&
                Number($.optionalGet(res.body, "$.proxyUsedMb") ?? 0) === 0 &&
                times[0] !== undefined && times[1] !== undefined &&
                (times[1] - times[0] + 86400) % 86400 < 300
            ) {
                throw new Error(
                    "browser stopped; waiting for its final proxy traffic",
                );
            }
            return { released: true };
        },
    },
});
