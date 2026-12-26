import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { discoverNotes, zDiscoverBody } from "../../schema/search.ts";

/** POST /company/discover billed as the Company Premium product (provider docs). */
export default defineEndpoint({
    meta: {
        displayName: "Company Premium Discover (Beta)",
        summary:
            "Find companies from a plain-English description (Company Premium fields).",
        description:
            "Describe the companies to find in plain English (industry, size, type, founding year, place), or ask for companies like one you name, and get matching records. Each record carries firmographics plus headcount by month, hires, departures, growth, turnover and tenure, split by job function and seniority. For an exact threshold use the matching /company/search endpoint.",
        docsUrl:
            "https://www.datalegion.ai/docs/api-reference/company-discovery",
        categories: ["company-enrichment"],
        notes: [
            ...discoverNotes,
            "The API key's account must hold the Company Premium product: the " +
            "response carries that account product's fields and draws " +
            "its credits.",
        ],
    },
    endpoint: "/company/discover/premium",
    request: { method: "POST", path: "/company/discover" },
    input: { schema: { body: zDiscoverBody.required({ limit: true }) } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "records returned",
            consumes: { credit: "company_premium", amount: 1 },
        },
        estimate: ({ data }) => ({
            counts: { RESULT: data.input.body.limit },
        }),
    },
});
