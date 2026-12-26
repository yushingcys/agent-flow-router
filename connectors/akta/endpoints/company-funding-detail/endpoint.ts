import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zCompanyPathParams } from "../../schema/common.ts";

/** GET /v1/company/enrichment/funding_detail/{company} - funding rounds, amounts and investors. */
export default defineEndpoint({
    meta: {
        displayName: "Akta Company Funding Detail",
        summary: "A company's total funding, rounds, and investors.",
        description:
            "Fetch the funding section of a company profile on its own: " +
            "funding stage, total raised in USD, and last funding date, " +
            "then the funding rounds with their dates and types and the " +
            "investors with their Akta uuids and websites.",
        docsUrl:
            "https://agent-docs.akta.pro/api-reference/company-data-funding_detail",
        categories: ["company-enrichment", "funding-data"],
        notes: [
            "Needs an Akta plan that includes this section: other keys get " +
            "a 403, which is not billed.",
        ],
    },
    request: {
        method: "GET",
        path: "/v1/company/enrichment/funding_detail/{company}",
    },
    input: { schema: { pathParams: zCompanyPathParams } },
    usage: {
        /** Flat 3 credits per call (agent-tier pricing table). */
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 3 },
        },
    },
});
