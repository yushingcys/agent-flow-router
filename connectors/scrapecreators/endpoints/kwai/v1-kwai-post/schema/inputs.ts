// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/kwai/post inputs. */
export const zQuery = z.object({
    url: z.string().describe("Kwai post URL").optional(),
});
