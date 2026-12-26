import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zCompanyPathParams } from "../../schema/common.ts";

/** GET /v1/company/enrichment/location/{company} - headquarters, offices and markets served. */
export default defineEndpoint({
    meta: {
        displayName: "Akta Company Location",
        summary: "A company's headquarters, offices, and markets served.",
        description:
            "Fetch the location section of a company profile on its own: " +
            "headquarters city, country, and region, the markets the " +
            "company serves, and its offices, each with city, country, " +
            "office type, description, and source links.",
        docsUrl:
            "https://agent-docs.akta.pro/api-reference/company-data-location",
        categories: ["company-enrichment"],
    },
    request: {
        method: "GET",
        path: "/v1/company/enrichment/location/{company}",
    },
    input: { schema: { pathParams: zCompanyPathParams } },
    usage: {
        /** Flat 0.5 credits per call (agent-tier pricing table). */
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.5 },
        },
    },
});
