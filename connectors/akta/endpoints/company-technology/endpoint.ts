import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zCompanyPathParams } from "../../schema/common.ts";

/** GET /v1/company/enrichment/technology/{company} - tech stack, integrations and AI capabilities. */
export default defineEndpoint({
    meta: {
        displayName: "Akta Company Technology",
        summary: "A company's core technology, integrations, and AI " +
            "capabilities.",
        description:
            "Fetch the technology section of a company profile on its own: " +
            "whether the company is technology focused, its core " +
            "technology, API and MCP availability with docs links, " +
            "integrations, AI capabilities and maturity, app store " +
            "listings, and product features with source links.",
        docsUrl:
            "https://agent-docs.akta.pro/api-reference/company-data-technology",
        categories: ["company-enrichment"],
    },
    request: {
        method: "GET",
        path: "/v1/company/enrichment/technology/{company}",
    },
    input: { schema: { pathParams: zCompanyPathParams } },
    usage: {
        /** Flat 2 credits per call (agent-tier pricing table). */
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 2 },
        },
    },
});
