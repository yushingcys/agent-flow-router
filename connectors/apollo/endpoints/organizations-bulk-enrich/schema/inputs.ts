import { z } from "zod";

/**
 * POST /organizations/bulk_enrich request body — the vendor mirror
 * (docs.apollo.io/reference/bulk-organization-enrichment). Enriches up to
 * 10 bare company domains in a single synchronous request.
 */
export const zOrganizationsBulkEnrichBody = z.object({
    domains: z.array(
        z.string().min(1).regex(/^[^\s/@]+$/).describe(
            "Bare company domain (no http(s)://, www., path, or @), e.g. 'apollo.io'.",
        ),
    ).min(1).max(10).describe(
        "Up to 10 bare company domains to enrich in one call (no www. or @), " +
            "e.g. ['apollo.io', 'stripe.com'].",
    ),
}).strict();
