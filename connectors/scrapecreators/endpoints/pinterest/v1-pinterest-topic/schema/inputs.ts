// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/pinterest/topic inputs. */
export const zQuery = z.object({
    url: z.string().describe("The Pinterest ideas URL of the topic to get."),
});
