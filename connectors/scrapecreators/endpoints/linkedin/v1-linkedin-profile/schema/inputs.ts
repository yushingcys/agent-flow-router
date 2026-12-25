// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/linkedin/profile inputs. */
export const zQuery = z.object({
    url: z.string().describe("The URL of the LinkedIn profile to get"),
});
