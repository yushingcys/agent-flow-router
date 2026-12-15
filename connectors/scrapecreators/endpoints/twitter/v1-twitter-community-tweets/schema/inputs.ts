// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/twitter/community/tweets inputs. */
export const zQuery = z.object({
    url: z.string().describe("Community URL"),
});
