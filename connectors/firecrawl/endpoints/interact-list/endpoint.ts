import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";

/**
 * `GET /v2/interact` lists every session on the shared account, live
 * control URLs included. The run returns only the rows this workspace OWNS,
 * and only the fields that describe them - never the URLs, which drive the
 * browser.
 */
export default defineEndpoint({
    meta: {
        displayName: "List Your Interact Browsers",
        summary:
            "List the browser sessions you own and whether they still run.",
        description: "List the browser sessions this workspace owns: " +
            "`sessionId`, status (active or destroyed), when each was " +
            "created and last used, its timeouts and the profile it " +
            "loaded. Connection URLs are only returned by " +
            "/interact/create. Free.",
        docsUrl:
            "https://docs.firecrawl.dev/api-reference/endpoint/browser-list",
        categories: ["browser-automation"],
    },
    endpoint: "/interact/list",
    request: { method: "GET", path: "/interact" },
    input: {
        schema: {
            queryParams: z.object({
                status: z.enum(["active", "destroyed"]).describe(
                    "Only sessions with this status.",
                ).optional(),
            }).strict(),
        },
    },
    timeouts: { requestMs: 30_000, runMs: 60_000 },
    usage: { model: { kind: UsageModelKind.FREE } },
    resources: { reads: [{ id: "firecrawl/interact-session" }] },
    lifecycle: {
        start: async ({ utils }) => {
            const $ = utils.json;
            const owned = await utils.resources.owned({
                resource: "firecrawl/interact-session",
            });
            if (owned.length === 0) {
                return {
                    kind: "COMPLETED",
                    httpStatus: 200,
                    output: { success: true, sessions: [] },
                };
            }
            const res = await utils.request();
            const listed = $.optionalGet(res.body, "$.sessions");
            if (
                res.status < 200 || res.status >= 300 || !Array.isArray(listed)
            ) {
                return {
                    kind: "COMPLETED",
                    httpStatus: res.status < 300 ? 502 : res.status,
                    providerHttpStatus: res.status,
                    output: res.status < 300
                        ? {
                            success: false,
                            error: "Firecrawl returned no session list",
                        }
                        : res.body,
                };
            }
            const sessions = listed.flatMap((s) => {
                const row = owned.find((o) =>
                    o.externalId === $.optionalGet(s, "$.id")
                );
                return row === undefined ? [] : [{
                    sessionId: row.externalId,
                    status: $.optionalGet(s, "$.status") ?? null,
                    createdAt: $.optionalGet(s, "$.createdAt") ?? null,
                    lastActivity: $.optionalGet(s, "$.lastActivity") ?? null,
                    ...(row.data as Record<string, string | number>),
                }];
            });
            return {
                kind: "COMPLETED",
                httpStatus: 200,
                output: { success: true, sessions },
            };
        },
    },
});
