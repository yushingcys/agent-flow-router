// deno-lint-ignore-file no-control-regex -- the vendor pattern bans control characters
import { z } from "zod";

/** GET /facebook/marketplace-locations query (https://litescrape.com/docs/facebook-marketplace-locations, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zFacebookMarketplaceLocationsQuery = z.object({
    query: z.string().min(1).max(150).regex(/^[^\x00-\x1f\x7f]+$/).describe(
        "City, neighborhood or postal code.",
    ),
}).strict();
