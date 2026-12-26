import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zSearchCompaniesCountBody } from "./schema/inputs.ts";

/** POST /v2/search/companies/count - how many companies match. */
export default defineEndpoint({
    meta: {
        displayName: "Count Companies",
        summary: "Count the companies a search would match, free.",
        description: "Count the companies matching the same filters as " +
            "/v2/search/companies without returning them, so you can size " +
            "and refine a list before paying for results.",
        docsUrl:
            "https://docs.reversecontact.com/endpoints/search-companies-count",
        categories: ["company-enrichment"],
    },
    request: { method: "POST", path: "/v2/search/companies/count" },
    input: { schema: { body: zSearchCompaniesCountBody } },
    usage: { model: { kind: UsageModelKind.FREE } },
});
