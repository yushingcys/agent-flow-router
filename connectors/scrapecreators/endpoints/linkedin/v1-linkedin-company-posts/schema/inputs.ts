// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/linkedin/company/posts inputs. */
export const zQuery = z.object({
    url: z.string().describe(
        "The LinkedIn company (/company/) or school (/school/) page URL, for example https://www.linkedin.com/school/oxfordsbs/",
    ),
    page: z.number().describe("The page number to get").optional(),
});
