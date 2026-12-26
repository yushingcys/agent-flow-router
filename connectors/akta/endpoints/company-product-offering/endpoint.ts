import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zCompanyPathParams } from "../../schema/common.ts";

/** GET /v1/company/enrichment/product_offering/{company} - products, brands and differentiators. */
export default defineEndpoint({
    meta: {
        displayName: "Akta Company Product Offering",
        summary: "A company's products, brands, and differentiators.",
        description:
            "Fetch the product offering section of a company profile on its " +
            "own: core offering, product overview, the problems solved, " +
            "functional benefits, differentiators, quantifiable outcomes, " +
            "brands, and the catalog of products and services.",
        docsUrl:
            "https://agent-docs.akta.pro/api-reference/company-data-product_offering",
        categories: ["company-enrichment"],
    },
    request: {
        method: "GET",
        path: "/v1/company/enrichment/product_offering/{company}",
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
