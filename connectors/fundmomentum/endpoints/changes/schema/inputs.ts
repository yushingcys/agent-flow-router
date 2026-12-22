import { z } from "zod";

/** GET /v1/changes query - fundmomentum.vc/openapi.json (read
 *  2026-12-22). `change_type` takes a comma-separated list on the wire. */
export const zFundChangesQueryParams = z.looseObject({
    since: z.string().describe(
        "ISO 8601 timestamp, or unix milliseconds as text. Vendor default " +
            "is the last 7 days.",
    ).optional(),
    change_type: z.string().regex(
        /^(created|signal_updated|close_updated)(,(created|signal_updated|close_updated))*$/,
    ).describe(
        "One or more of created, signal_updated, close_updated, " +
            "comma-separated. Use close_updated for new fund closes.",
    ).optional(),
    limit: z.number().int().min(1).max(200).describe(
        "Rows to return (vendor default 50). Does not change the price.",
    ).optional(),
    if_none_match: z.string().describe(
        "The `etag` of your previous response. An unchanged window is free.",
    ).optional(),
});
