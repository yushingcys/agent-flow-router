// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/google/adLibrary/advertisers/search inputs. */
export const zQuery = z.object({
    query: z.string().describe("The query to search for"),
    region: z.string().describe(
        "2-letter country code to search in. Defaults to US when omitted.",
    ).optional(),
});
