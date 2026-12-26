// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/github/user/pull-requests inputs. */
export const zQuery = z.object({
    handle: z.string().describe(
        "GitHub username/handle of the user you want pull requests for",
    ),
    since: z.string().describe(
        "Only return pull requests created on or after this date. Use YYYY-MM-DD.",
    ).optional(),
    until: z.string().describe(
        "Only return pull requests created on or before this date. Use YYYY-MM-DD.",
    ).optional(),
    cursor: z.number().describe(
        "Cursor from the previous response. Defaults to 1.",
    ).optional(),
});
