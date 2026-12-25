// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/kwai/profile inputs. */
export const zQuery = z.object({
    handle: z.string().describe("Kwai profile handle. Use this or url.")
        .optional(),
    url: z.string().describe("Kwai profile URL. Use this or handle.")
        .optional(),
});
