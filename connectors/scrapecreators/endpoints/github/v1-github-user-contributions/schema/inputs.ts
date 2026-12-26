// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/github/user/contributions inputs. */
export const zQuery = z.object({
    handle: z.string().describe("GitHub handle").optional(),
    url: z.string().describe("GitHub profile URL").optional(),
    year: z.number().describe(
        "Contribution graph year. Defaults to the current year.",
    ).optional(),
});
