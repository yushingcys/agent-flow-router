// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/github/user/activity inputs. */
export const zQuery = z.object({
    handle: z.string().describe("GitHub handle").optional(),
    url: z.string().describe(
        "GitHub user URL, e.g. https://github.com/kentcdodds.",
    ).optional(),
    year: z.number().describe(
        "When provided, returns profile contribution activity for that year. Defaults to the current year.",
    ).optional(),
    cursor: z.number().describe(
        "Cursor from the previous response. Pages backward by month through the selected year.",
    ).optional(),
});
