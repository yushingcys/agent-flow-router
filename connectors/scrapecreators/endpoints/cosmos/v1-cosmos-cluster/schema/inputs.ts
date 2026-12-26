// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/cosmos/cluster inputs. */
export const zQuery = z.object({
    url: z.string().describe("Public Cosmos collection URL."),
});
