// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/facebook/events inputs. */
export const zQuery = z.object({
    url: z.string().describe("The URL of the city's Facebook Events page"),
    time: z.enum(["today", "this_week", "next_week"]).describe(
        "The time frame to search for. Defaults to all time",
    ).optional(),
    cursor: z.string().describe("The cursor to paginate to the next page")
        .optional(),
});
