import { z } from "zod";
import { defineResource, resourceUsage } from "@shared/core";

/**
 * firecrawl/browser-profile - saved browser state (cookies, localStorage,
 * logins) owned by this workspace. The externalId is the profile NAME,
 * which Firecrawl scopes to its whole account: any session opened with a
 * name shares that profile's state. So names are allocated by
 * /browser-profiles/provision, never chosen, and only an owned one loads.
 * Free: Firecrawl prices sessions, not profiles.
 */
export default defineResource({
    slug: "browser-profile",
    meta: {
        displayName: "Browser Profile",
        summary: "Saved cookies and logins your browser sessions can load.",
        description: "Persistent browser state for Firecrawl interact " +
            "sessions, private to this workspace. A session that loads it " +
            "starts with the cookies, storage and logins the last saving " +
            "session left. Free to keep; release it to delete the state.",
        docsUrl:
            "https://docs.firecrawl.dev/features/browser#persistent-sessions",
    },
    data: z.strictObject({ label: z.string().optional() }),
    usage: resourceUsage.free(),
    lifecycle: {
        /** Always alive: Firecrawl lists a profile only once a session has
         *  saved to it, so a missing one is unused, not gone. */
        // deno-lint-ignore require-await
        verify: async () => ({ active: true }),
        /** `DELETE /v2/interact/profiles/{name}`, the route Firecrawl's own
         *  CLI documents and calls for `interact profiles delete`. 404 means
         *  nothing was ever saved, or it is already deleted. */
        release: async ({ data, utils }) => {
            const res = await utils.http({
                method: "DELETE",
                path: "/v2/interact/profiles/" +
                    encodeURIComponent(data.resource.externalId),
            });
            if (
                !(res.status >= 200 && res.status < 300) && res.status !== 404
            ) {
                throw new Error(
                    "firecrawl browser profile release failed with HTTP " +
                        res.status,
                );
            }
            return { released: true };
        },
    },
});
