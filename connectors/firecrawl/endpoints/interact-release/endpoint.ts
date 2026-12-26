import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zSessionPath } from "../../schema/interact.ts";

/**
 * `DELETE /v2/interact/{sessionId}` - the interact-session RELEASES anchor.
 * The browser closes IN the run (its meter must stop now, and a saving
 * profile is written on close); the settle mark then has the host settle
 * the session's minutes. A session a timeout already ended is a clean
 * release, not an error.
 */
export default defineEndpoint({
    meta: {
        displayName: "Release Interact Browser",
        summary: "Close a browser session you own and stop its meter.",
        description: "Close a browser session you own. Its per-minute " +
            "billing stops, and if it loaded a profile with saveChanges its " +
            "cookies and logins are saved to that profile. A session that " +
            "already timed out releases cleanly.",
        docsUrl:
            "https://docs.firecrawl.dev/api-reference/endpoint/browser-delete",
        categories: ["browser-automation"],
    },
    endpoint: "/interact/release",
    request: { method: "DELETE", path: "/interact/{sessionId}" },
    input: { schema: { pathParams: zSessionPath } },
    timeouts: { requestMs: 60_000, runMs: 70_000 },
    usage: { model: { kind: UsageModelKind.FREE } },
    resources: {
        releases: [{
            id: "firecrawl/interact-session",
            key: "$.pathParams.sessionId",
        }],
    },
    lifecycle: {
        start: async ({ utils }) => {
            const res = await utils.request();
            const ended = res.status === 404 || res.status === 410;
            return {
                kind: "COMPLETED",
                httpStatus: ended ? 200 : res.status,
                providerHttpStatus: res.status,
                output: ended ? { success: true } : res.body,
            };
        },
    },
});
