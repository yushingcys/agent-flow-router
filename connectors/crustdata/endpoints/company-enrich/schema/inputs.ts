import { z } from "zod";

/** `GET /screener/company` query parameters (docs.crustdata.com). */
export const zCompanyEnrichQueryParams = z.strictObject({
    company_domain: z.string().min(1).optional().describe(
        "Comma-separated company domains to enrich, e.g. 'stripe.com' or 'stripe.com,figma.com'.",
    ),
    company_name: z.string().min(1).optional().describe(
        "Comma-separated company names to enrich, e.g. 'Stripe,Figma'.",
    ),
    company_linkedin_url: z.string().min(1).optional().describe(
        "Comma-separated LinkedIn company profile URLs.",
    ),
    company_id: z.string().min(1).optional().describe(
        "Comma-separated Crustdata numeric company IDs.",
    ),
    fields: z.string().min(1).optional().describe(
        "Comma-separated subset of fields to return (e.g. 'company_name,headcount,funding_and_investment,web_traffic').",
    ),
    enrich_realtime: z.boolean().optional().describe(
        "When true, trigger live real-time enrichment instead of cached database records (5 credits/company instead of 1).",
    ),
});
