import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zProfileName } from "../../schema/interact.ts";

/**
 * `DELETE /v2/interact/profiles/{name}` - the browser-profile RELEASES
 * anchor. Not in the OpenAPI file; it is the route behind the documented
 * CLI command `firecrawl interact profiles delete`
 * (https://docs.firecrawl.dev/sdks/cli#saved-browser-profiles, called in
 * github.com/firecrawl/cli src/commands/interact.ts, read 2026-12-25).
 *
 * A session still open on the profile would save it back on close, leaving
 * logins under a name nobody owns, so the run refuses while one is. 404
 * means nothing was ever saved: released all the same.
 */
export default defineEndpoint({
    meta: {
        displayName: "Delete Browser Profile",
        summary: "Delete a browser profile you own and its saved logins.",
        description: "Permanently delete a browser profile you own, with " +
            "the cookies, storage and logins saved in it. Release any " +
            "session still using it first. Free.",
        docsUrl: "https://docs.firecrawl.dev/sdks/cli#saved-browser-profiles",
        categories: ["browser-automation"],
        notes: [
            "Irreversible.",
            "A profile an open session still uses answers 409: that " +
            "session would save the logins again when it closes.",
        ],
    },
    endpoint: "/browser-profiles/release",
    request: { method: "DELETE", path: "/interact/profiles/{name}" },
    input: {
        schema: { pathParams: z.object({ name: zProfileName }).strict() },
    },
    timeouts: { requestMs: 30_000, runMs: 60_000 },
    usage: { model: { kind: UsageModelKind.FREE } },
    resources: {
        releases: [{
            id: "firecrawl/browser-profile",
            key: "$.pathParams.name",
        }],
        reads: [{ id: "firecrawl/interact-session" }],
    },
    lifecycle: {
        start: async ({ data, utils }) => {
            const $ = utils.json;
            const name = String(data.input.pathParams?.name);
            const using = (await utils.resources.owned({
                resource: "firecrawl/interact-session",
            })).filter((row) => $.optionalGet(row.data, "$.profile") === name)
                .map((row) => row.externalId);
            if (using.length > 0) {
                const live = await utils.http({
                    method: "GET",
                    path: "/v2/interact",
                    queryParams: { status: "active" },
                });
                const sessions = $.optionalGet(live.body, "$.sessions");
                if (
                    live.status < 200 || live.status >= 300 ||
                    !Array.isArray(sessions)
                ) {
                    throw new Error(
                        "firecrawl session list failed with HTTP " +
                            live.status,
                    );
                }
                const open = using.filter((id) =>
                    sessions.some((s) => $.optionalGet(s, "$.id") === id)
                );
                if (open.length > 0) {
                    return {
                        kind: "COMPLETED",
                        httpStatus: 409,
                        output: {
                            success: false,
                            error: "Release the sessions still using this " +
                                "profile first (/interact/release): " +
                                open.join(", "),
                        },
                    };
                }
            }
            const res = await utils.request();
            return {
                kind: "COMPLETED",
                httpStatus: res.status === 404 ? 200 : res.status,
                providerHttpStatus: res.status,
                output: res.status === 404 ? { success: true } : res.body,
            };
        },
    },
});
