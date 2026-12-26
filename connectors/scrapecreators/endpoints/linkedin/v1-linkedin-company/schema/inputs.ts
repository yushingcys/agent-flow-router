// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/linkedin/company inputs. */
export const zQuery = z.object({
    url: z.string().describe("The URL of the LinkedIn company page to get"),
});
