import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zCompanyPathParams } from "../../schema/common.ts";

/** GET /v1/company/enrichment/mna_and_investment/{company} - acquisitions and outbound investments. */
export default defineEndpoint({
    meta: {
        displayName: "Akta Company M&A and Investments",
        summary: "A company's acquisitions and outbound investments.",
        description:
            "Fetch the M&A and investment section of a company profile on " +
            "its own: how many acquisitions and investments the company has " +
            "made and when it last made one, then the acquired and invested " +
            "companies with their Akta uuids, websites, and announcement " +
            "dates.",
        docsUrl:
            "https://agent-docs.akta.pro/api-reference/company-data-mna_and_investment",
        categories: ["company-enrichment", "funding-data"],
        notes: [
            "Needs an Akta plan that includes this section: other keys get " +
            "a 403, which is not billed.",
            "The lists can be shorter than the totals; the section's `note` " +
            "says how many more deals are held.",
        ],
    },
    request: {
        method: "GET",
        path: "/v1/company/enrichment/mna_and_investment/{company}",
    },
    input: { schema: { pathParams: zCompanyPathParams } },
    usage: {
        /** Flat 5 credits per call (agent-tier pricing table). */
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 5 },
        },
    },
});
