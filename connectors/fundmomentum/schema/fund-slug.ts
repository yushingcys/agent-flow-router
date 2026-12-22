import { z } from "zod";

/** Fund lookup query - fundmomentum.vc/openapi.json (read 2026-12-22). */
export const zFundSlugQueryParams = z.looseObject({
    slug: z.string().min(1).describe(
        "Fund slug exactly as returned by a fund search or startup match.",
    ),
});
