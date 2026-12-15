// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/facebook/answers inputs. */
export const zQuery = z.object({
    url: z.string().describe("The Facebook Answers topic page URL."),
});
