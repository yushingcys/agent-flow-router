import { z } from "zod";

/** `GET /v2/brands/{domain}` path parameters (docs.brandfetch.com). */
export const zBrandDomainPathParams = z.strictObject({
    domain: z.string().min(1).describe(
        "Brand domain or identifier, e.g. 'stripe.com', 'nike.com', or a Brandfetch ID.",
    ),
});
