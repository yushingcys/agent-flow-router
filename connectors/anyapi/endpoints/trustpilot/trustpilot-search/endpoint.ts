// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Trustpilot Search",
        summary:
            "Search Trustpilot for companies by name or keyword and get each match's domain, TrustScore, star rating, review count, categories and contact details, 10 to a page.",
        description:
            "Search Trustpilot for companies by name or keyword and get each match's domain, TrustScore, star rating, review count, categories and contact details, 10 to a page. Page by number with page.",
        docsUrl: "https://getanyapi.com/api/trustpilot/search",
        categories: ["company-reviews"],
    },
    endpoint: "/trustpilot.search",
    request: { method: "POST", path: "/v1/run/trustpilot.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});
