// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/linkedin/job inputs. */
export const zQuery = z.object({
    url: z.string().describe(
        "HTTPS LinkedIn job URL. Use the URL from search or a /jobs/view/ link ending in the numeric job ID.",
    ),
});
