import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zCompanyPathParams } from "../../schema/common.ts";

/** GET /v1/company/enrichment/firmographic/{company} - identity, classification and basic facts. */
export default defineEndpoint({
    meta: {
        displayName: "Akta Company Firmographics",
        summary: "A company's identity, type, founding year, and headcount " +
            "range.",
        description:
            "Fetch the firmographic section of a company profile on its " +
            "own: display and legal name, website, long and short " +
            "descriptions, company type, founded year, operating status, " +
            "ownership category, headcount range (and count where held), " +
            "logo URL, and Akta rank.",
        docsUrl:
            "https://agent-docs.akta.pro/api-reference/company-data-firmographic",
        categories: ["company-enrichment"],
    },
    request: {
        method: "GET",
        path: "/v1/company/enrichment/firmographic/{company}",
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
