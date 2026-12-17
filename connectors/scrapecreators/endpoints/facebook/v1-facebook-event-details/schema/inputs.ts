// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/facebook/event/details inputs. */
export const zQuery = z.object({
    id: z.string().describe("The ID of the event").optional(),
    url: z.string().describe("The URL of the event").optional(),
});
