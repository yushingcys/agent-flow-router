import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zCompanyEnrichQueryParams } from "./schema/inputs.ts";

/** GET /screener/company — enrich companies with funding, headcount, and growth signals. */
export default defineEndpoint({
    meta: {
        displayName: "Enrich Company",
        summary:
            "Enrich companies by domain, name, or LinkedIn URL with funding, headcount growth, web traffic, and job signals.",
        description:
            "Retrieve deep B2B company intelligence from Crustdata for one or " +
            "more companies (comma-separated domains, names, LinkedIn URLs, or " +
            "IDs): firmographics, total and departmental headcount growth, " +
            "funding rounds and investors, web traffic trends, LinkedIn " +
            "follower growth, active job openings, and news signals.",
        docsUrl: "https://docs.crustdata.com/docs/api/company-enrichment",
        categories: [
            "company-enrichment",
            "funding-data",
            "company-news",
        ],
        notes: [
            "Provide at least one identifier: `company_domain`, `company_name`, `company_linkedin_url`, or `company_id`.",
            "Costs 1 Crustdata credit per company returned from cache, or 5 credits per company when `enrich_realtime: true`.",
        ],
    },
    endpoint: "/screener/company",
    request: { method: "GET", path: "/screener/company" },
    input: { schema: { queryParams: zCompanyEnrichQueryParams } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "credits",
            consumes: { credit: "default", amount: 1 },
        },
        estimate: ({ data }) => {
            const q = data.input.queryParams ?? {};
            const raw = q.company_domain ?? q.company_name ??
                q.company_linkedin_url ?? q.company_id ?? "";
            const n = raw.split(",").filter((s) => s.trim() !== "").length;
            const companies = n > 0 ? n : 1;
            return {
                counts: {
                    CREDIT: companies * (q.enrich_realtime ? 5 : 1),
                },
            };
        },
        evidence: ({ data }) => {
            const q = data.input.queryParams ?? {};
            const companies = Array.isArray(data.output)
                ? data.output.length
                : 1;
            return {
                counts: {
                    CREDIT: companies * (q.enrich_realtime ? 5 : 1),
                },
            };
        },
    },
});
