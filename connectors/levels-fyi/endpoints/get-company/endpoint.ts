import { defineEndpoint } from "@shared/core";
import { zCompanyPath } from "./schema/inputs.ts";

/** GET /v1/api/lookup/companies/{companyNameOrSlug} - company facts. */
export default defineEndpoint({
    meta: {
        displayName: "Get Company Profile",
        summary: "Get a company's profile, including its stock vesting " +
            "schedule.",
        description: "Look up one company by slug (preferred) or name: " +
            "description, website, industry, founding year, employee " +
            "count, ticker, headquarters, estimated revenue, and how its " +
            "stock vests (type, schedule, front-loading).",
        categories: ["company-enrichment"],
        notes: [
            "120 requests per minute.",
        ],
    },
    request: { method: "GET", path: "/lookup/companies/{companyNameOrSlug}" },
    input: { schema: { pathParams: zCompanyPath } },
});
