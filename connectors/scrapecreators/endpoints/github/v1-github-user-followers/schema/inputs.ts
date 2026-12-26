// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/github/user/followers inputs. */
export const zQuery = z.object({
    handle: z.string().describe(
        "GitHub username/handle of the user you want the followers for",
    ).optional(),
    url: z.string().describe(
        "GitHub user URL, e.g. https://github.com/torvalds.",
    ).optional(),
    cursor: z.number().describe(
        "Cursor from the previous response. Defaults to 1.",
    ).optional(),
});
