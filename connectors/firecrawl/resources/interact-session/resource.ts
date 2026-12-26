import { z } from "zod";
import { defineResource, Unit } from "@shared/core";
import { zInteractBody } from "../../schema/interact.ts";

/**
 * firecrawl/interact-session - a rented remote browser owned by this
 * workspace. The externalId is Firecrawl's session id.
 *
 * USAGE (design D39): one ESTIMATED line, 2 credits per browser minute,
 * prorated by the second with a one-minute minimum
 * (https://docs.firecrawl.dev/billing, read 2026-12-25). The 7-credit rate
 * is for AI `prompt` sessions, which a standalone session cannot start.
 *
 * Firecrawl reports the billed total only in the answer to the DELETE that
 * ends a session, never for one that timed out, so the meter is the
 * session's lifetime off `GET /v2/interact`: from createdAt to the window
 * end while it runs, and once destroyed to the earlier of its two timeouts.
 * A session lives an hour at most, always inside the first DAY period, so
 * a window that opens after the session ended reads zero.
 */
export default defineResource({
    slug: "interact-session",
    meta: {
        displayName: "Interact Browser Session",
        summary: "A remote browser you drive with code, billed per minute.",
        description: "A Firecrawl remote browser owned by this workspace, " +
            "driven with /interact/execute or over CDP. 2 credits per " +
            "browser minute, idle time included, one minute minimum, until " +
            "it is released or one of its timeouts ends it.",
        docsUrl: "https://docs.firecrawl.dev/features/browser",
    },
    data: z.strictObject({
        ttl: z.number(),
        activityTtl: z.number(),
        profile: z.string().optional(),
    }),
    inputs: { create: zInteractBody },
    usage: {
        period: { unit: "DAY", count: 1, anchor: "CREATION_TIME" },
        lines: {
            minutes: {
                price: {
                    unit: Unit.MINUTE,
                    consumes: { credit: "default", amount: 2 },
                },
            },
        },
    },
    reconcileUsage: {
        minutes: {
            everyMs: 3_600_000,
            /** ISO timestamps are parsed by hand: `Date` is not a
             *  closed-term global. */
            get: async ({ data, utils }) => {
                const res = await utils.http({
                    method: "GET",
                    path: "/v2/interact",
                });
                const sessions = utils.json.optionalGet(
                    res.body,
                    "$.sessions",
                );
                const session = (Array.isArray(sessions) ? sessions : []).find(
                    (s) =>
                        utils.json.optionalGet(s, "$.id") ===
                            data.resource.externalId,
                );
                if (
                    res.status < 200 || res.status >= 300 ||
                    session === undefined
                ) {
                    // never "$0": a session we created is listed, so its
                    // absence is a read problem - settle late
                    throw new Error(
                        "firecrawl interact session " +
                            data.resource.externalId +
                            " not readable, HTTP " + res.status,
                    );
                }
                const created = utils.json.str(session, "$.createdAt");
                const [startMs, activeMs, fromMs, toMs] = [
                    created,
                    utils.json.optionalStr(session, "$.lastActivity") ??
                        created,
                    data.window.startIso,
                    data.window.endIso,
                ].map((iso) => {
                    const m =
                        /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(\.\d+)?(Z|([+-])(\d{2}):(\d{2}))$/
                            .exec(iso);
                    if (m === null) {
                        throw new Error("unparseable timestamp " + iso);
                    }
                    const month = Number(m[2]);
                    const year = Number(m[1]) - (month <= 2 ? 1 : 0);
                    const era = Math.floor(year / 400);
                    const yoe = year - era * 400;
                    const doy = Math.floor(
                        (153 * (month + (month > 2 ? -3 : 9)) + 2) / 5,
                    ) + Number(m[3]) - 1;
                    const doe = yoe * 365 + Math.floor(yoe / 4) -
                        Math.floor(yoe / 100) + doy;
                    const days = era * 146_097 + doe - 719_468;
                    const offsetMin = m[8] === "Z"
                        ? 0
                        : (m[9] === "-" ? -1 : 1) *
                            (Number(m[10]) * 60 + Number(m[11]));
                    return days * 86_400_000 + Number(m[4]) * 3_600_000 +
                        (Number(m[5]) - offsetMin) * 60_000 +
                        Number(m[6]) * 1000 +
                        Math.round(Number(m[7] ?? "0") * 1000);
                });
                const { ttl, activityTtl } = data.resource.data;
                const endMs = Math.min(
                    toMs,
                    startMs + ttl * 1000,
                    utils.json.optionalGet(session, "$.status") === "active"
                        ? toMs
                        : activeMs + activityTtl * 1000,
                );
                const minutes = endMs <= fromMs
                    ? 0
                    : Math.max(endMs - startMs, 60_000) / 60_000;
                return { consumes: { credit: "default", amount: minutes * 2 } };
            },
        },
    },
    lifecycle: {
        /** Alive while listed `active`. A failed read throws: never conclude
         *  from a flaky one. */
        verify: async ({ data, utils }) => {
            const res = await utils.http({
                method: "GET",
                path: "/v2/interact",
                queryParams: { status: "active" },
            });
            const sessions = utils.json.optionalGet(res.body, "$.sessions");
            if (
                res.status < 200 || res.status >= 300 ||
                !Array.isArray(sessions)
            ) {
                throw new Error(
                    "firecrawl interact session verify failed with HTTP " +
                        res.status,
                );
            }
            return sessions.some((s) =>
                    utils.json.optionalGet(s, "$.id") ===
                        data.resource.externalId
                )
                ? { active: true }
                : { active: false, inactiveReason: "not_active" };
        },
        /** Ends the session if it still runs. Firecrawl does not document
         *  what deleting an ended one answers, so the list decides. */
        release: async ({ data, utils }) => {
            const res = await utils.http({
                method: "GET",
                path: "/v2/interact",
                queryParams: { status: "active" },
            });
            const sessions = utils.json.optionalGet(res.body, "$.sessions");
            if (
                res.status < 200 || res.status >= 300 ||
                !Array.isArray(sessions)
            ) {
                throw new Error(
                    "firecrawl interact session release could not list " +
                        "sessions, HTTP " + res.status,
                );
            }
            const running = sessions.some((s) =>
                utils.json.optionalGet(s, "$.id") === data.resource.externalId
            );
            if (!running) return { released: true };
            const gone = await utils.http({
                method: "DELETE",
                path: "/v2/interact/" +
                    encodeURIComponent(data.resource.externalId),
            });
            if (gone.status < 200 || gone.status >= 300) {
                throw new Error(
                    "firecrawl interact session release failed with HTTP " +
                        gone.status,
                );
            }
            return { released: true };
        },
    },
});
