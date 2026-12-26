import { z } from "zod";
import { defineResource, Unit } from "@shared/core";

/**
 * browseruse/agent-session - an agent conversation. The externalId is the
 * vendor's session id. Each run bills its own model cost; this resource
 * bills what outlives a run: the time and proxy traffic of the browsers the
 * session opened. An idle session has no browser and costs nothing.
 *
 * USAGE: one ESTIMATED line on a one-day clock, read from the vendor's
 * per-browser `browserCost + proxyCost`. A browser belongs to the day it
 * STARTED in, and a day with a browser still open cannot be settled yet:
 * the read throws and is retried, never a partial figure. The session is
 * recorded when its first run ends, so the first window also takes the
 * browser that run opened before it.
 */
export default defineResource({
    slug: "agent-session",
    meta: {
        displayName: "Browser Agent Session",
        summary:
            "An agent conversation; bills its browser time and proxy traffic.",
        description: "A Browser Use agent session owned by this workspace. " +
            "Its browsers cost $0.06 per hour by the minute, plus $5 per GB " +
            "of residential proxy traffic; an idle session is free.",
        docsUrl: "https://docs.browser-use.com/cloud/guides/billing",
    },
    data: z.strictObject({ task: z.string(), openedAt: z.string() }),
    usage: {
        period: { unit: "DAY", count: 1, anchor: "CREATION_TIME" },
        lines: {
            browser: {
                price: {
                    unit: Unit.CREDIT,
                    every: 1,
                    consumes: { credit: "default", amount: 1 },
                },
            },
        },
    },
    reconcileUsage: {
        browser: {
            everyMs: 3_600_000,
            get: async ({ data, utils }) => {
                const $ = utils.json;
                const res = await utils.http({
                    method: "GET",
                    path: "/api/v4/browsers",
                    // ponytail: one page; page through it if a session ever
                    // opens more than 100 browsers
                    queryParams: {
                        agentSessionId: data.resource.externalId,
                        pageSize: "100",
                    },
                });
                if (res.status < 200 || res.status >= 300) {
                    throw new Error(
                        "browseruse session browsers read failed with HTTP " +
                            res.status,
                    );
                }
                if ($.num(res.body, "$.totalItems") > 100) {
                    throw new Error(
                        "browseruse session has more than 100 browsers",
                    );
                }
                /** Whole days of a UTC ISO stamp; `Date` is not a global
                 *  here. */
                const day = (iso: string): number => {
                    const month = Number(iso.slice(5, 7));
                    const year = Number(iso.slice(0, 4)) - (month <= 2 ? 1 : 0);
                    return 365 * year + Math.floor(year / 4) -
                        Math.floor(year / 100) + Math.floor(year / 400) +
                        Math.floor(
                            (153 * (month + (month > 2 ? -3 : 9)) + 2) / 5,
                        ) + Number(iso.slice(8, 10));
                };
                const { startIso, endIso } = data.window;
                const opened = data.resource.data.openedAt;
                // the first run ends the same or the next calendar day; the
                // second window starts a full day after that
                const first = day(startIso) - day(opened) === 0 ||
                    (day(startIso) - day(opened) === 1 &&
                        startIso.slice(11, 19) < opened.slice(11, 19));
                const items = $.get(res.body, "$.items");
                const own = (Array.isArray(items) ? items : []).filter(
                    (item) => {
                        const started = $.str(item, "$.startedAt").slice(0, 19);
                        return started < endIso.slice(0, 19) &&
                            (first || started >= startIso.slice(0, 19));
                    },
                );
                if (
                    own.some((item) => $.str(item, "$.status") !== "stopped")
                ) {
                    throw new Error(
                        "a browser of this session is still open; its cost " +
                            "settles when it closes",
                    );
                }
                const cost = own.map((item) =>
                    Number($.get(item, "$.browserCost")) +
                    Number($.get(item, "$.proxyCost"))
                ).reduce((sum, n) => sum + n, 0);
                if (!Number.isFinite(cost)) {
                    throw new Error("browseruse browser cost is unreadable");
                }
                return { consumes: { credit: "default", amount: cost } };
            },
        },
    },
    lifecycle: {
        verify: async ({ data, utils }) => {
            const res = await utils.http({
                method: "GET",
                path: "/api/v4/sessions/" +
                    encodeURIComponent(data.resource.externalId),
            });
            if (res.status === 404) {
                return { active: false, inactiveReason: "http_404" };
            }
            if (res.status < 200 || res.status >= 300) {
                throw new Error(
                    "browseruse session verify failed with HTTP " + res.status,
                );
            }
            return { active: true };
        },
        /**
         * Stop the session's open browsers, wait for their final proxy
         * figure (it can read zero for a while after a stop, see
         * resources/browser), then delete the session, which also cancels a
         * run in flight. Throwing retries, so nothing is deleted before its
         * cost is known.
         */
        release: async ({ data, utils }) => {
            const $ = utils.json;
            const id = data.resource.externalId;
            const list = await utils.http({
                method: "GET",
                path: "/api/v4/browsers",
                queryParams: { agentSessionId: id, pageSize: "100" },
            });
            if (list.status < 200 || list.status >= 300) {
                throw new Error(
                    "browseruse session browsers read failed with HTTP " +
                        list.status,
                );
            }
            const items = $.get(list.body, "$.items");
            const browsers = Array.isArray(items) ? items : [];
            const open = browsers.filter((item) =>
                $.str(item, "$.status") === "active"
            );
            for (const item of open) {
                await utils.http({
                    method: "PATCH",
                    path: "/api/v4/browsers/" +
                        encodeURIComponent($.str(item, "$.id")),
                    body: { action: "stop" },
                });
            }
            if (open.length > 0) {
                throw new Error("stopping the session's browser");
            }
            const now = /(\d\d):(\d\d):(\d\d) GMT$/.exec(
                list.headers.date ?? "",
            );
            const fresh = browsers.some((item) => {
                const at = /T(\d\d):(\d\d):(\d\d)/.exec(
                    String($.optionalGet(item, "$.finishedAt")),
                );
                // time of day only: an old browser that happens to match
                // delays the release by at most 5 minutes
                return at !== null && now !== null &&
                    Number($.optionalGet(item, "$.proxyUsedMb") ?? 0) === 0 &&
                    ((Number(now[1]) - Number(at[1])) * 3600 +
                                    (Number(now[2]) - Number(at[2])) * 60 +
                                    Number(now[3]) - Number(at[3]) + 86400) %
                                86400 < 300;
            });
            if (fresh) {
                throw new Error(
                    "browser stopped; waiting for its final proxy traffic",
                );
            }
            const del = await utils.http({
                method: "DELETE",
                path: "/api/v4/sessions/" + encodeURIComponent(id),
            });
            if (
                !(del.status >= 200 && del.status < 300) && del.status !== 404
            ) {
                throw new Error(
                    "browseruse session delete failed with HTTP " + del.status,
                );
            }
            return { released: true };
        },
    },
});
