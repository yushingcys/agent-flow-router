import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zCompanyPathParams } from "../../schema/common.ts";

/** GET /v1/company/enrichment/management_profile/{company} - founders, executives and board. */
export default defineEndpoint({
    meta: {
        displayName: "Akta Company Management Profile",
        summary: "A company's founders and leadership team.",
        description:
            "Fetch the management profile section of a company profile on " +
            "its own: how many leadership profiles are held, then each " +
            "person's name, designation, start date, overview, commentary, " +
            "and source links.",
        docsUrl:
            "https://agent-docs.akta.pro/api-reference/company-data-management_profile",
        categories: ["company-enrichment"],
    },
    request: {
        method: "GET",
        path: "/v1/company/enrichment/management_profile/{company}",
    },
    input: { schema: { pathParams: zCompanyPathParams } },
    usage: {
        /** Flat 1 credit per call (agent-tier pricing table). */
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
