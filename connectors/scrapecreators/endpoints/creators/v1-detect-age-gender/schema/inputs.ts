// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/detect-age-gender inputs. */
export const zQuery = z.object({
    url: z.string().describe("URL to users social profile"),
});
