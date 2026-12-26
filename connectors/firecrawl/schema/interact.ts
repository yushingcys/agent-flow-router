import { z } from "zod";

/**
 * Interact (standalone browser session) and browser-profile fragments,
 * mirrored from v2-openapi.json `/interact*` and
 * https://docs.firecrawl.dev/features/browser, read 2026-12-25.
 */

export const zSessionPath = z.object({
    sessionId: z.string().min(1).describe(
        "The id of an interact session YOU OWN, from /interact/create or " +
            "/interact/list.",
    ),
}).strict();

export const zProfileName = z.string().min(1).max(128).describe(
    "The name of a browser profile YOU OWN, from /browser-profiles/provision.",
);

/**
 * `POST /v2/interact` body. `.strict()`, unlike the scrape mirrors: two
 * options are left out on purpose and must not slip through.
 * `zeroDataRetention` is enabled per Firecrawl team and doubles the rate
 * the session resource prices; `recordSession` is named in the docs but
 * not described there, and would keep a recording on the shared account.
 */
export const zInteractBody = z.object({
    ttl: z.number().int().min(30).max(3600).describe(
        "Total session lifetime in seconds (30-3600). The session ends then " +
            "even if it is in use.",
    ).optional(),
    activityTtl: z.number().int().min(10).max(3600).describe(
        "End the session after this many idle seconds (10-3600).",
    ).optional(),
    streamWebView: z.boolean().describe(
        "Stream a live view of the browser (default true).",
    ).optional(),
    blockAds: z.boolean().describe(
        "Block ads, trackers and cookie popups (default true).",
    ).optional(),
    profile: z.object({
        name: zProfileName,
        saveChanges: z.boolean().describe(
            "Save cookies and storage back to the profile when the session " +
                "is released (default true). Only one saving session at a " +
                "time; false only reads.",
        ).optional(),
    }).strict().describe("Load a saved browser profile.").optional(),
    location: z.object({
        country: z.string().regex(/^[A-Za-z]{2}$/).describe(
            "ISO 3166-1 alpha-2 country code, e.g. GB or DE.",
        ),
    }).strict().describe("Country to browse from (default US).").optional(),
}).strict();
