// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/github/user inputs. */
export const zQuery = z.object({
    handle: z.string().describe(
        "GitHub username/handle of the user you want the details for",
    ).optional(),
    url: z.string().describe(
        "GitHub user URL, e.g. https://github.com/torvalds.",
    ).optional(),
});
