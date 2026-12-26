// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/cosmos/post inputs. */
export const zQuery = z.object({
    url: z.string().describe("Public Cosmos post URL."),
});
