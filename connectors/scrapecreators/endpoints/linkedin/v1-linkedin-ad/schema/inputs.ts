// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/linkedin/ad inputs. */
export const zQuery = z.object({
    url: z.string().describe("The url of the ad"),
});
