import { defineEndpoint } from "@shared/core";
import { zLookupCompaniesQuery } from "./schema/inputs.ts";

/** GET /v1/api/lookup/companies - company names to slugs. */
export default defineEndpoint({
    meta: {
        displayName: "Find Company Slug",
        summary: "Turn a company name into the slug the pay endpoints need.",
        description:
            "Search companies by name and get matching names and slugs to " +
            "use in the benchmark, company and brief endpoints.",
        notes: [
            "120 requests per minute.",
        ],
    },
    request: { method: "GET", path: "/lookup/companies" },
    input: { schema: { queryParams: zLookupCompaniesQuery } },
});
