// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Trustpilot Company",
        summary:
            "Fetch a company's Trustpilot page by domain or URL: TrustScore, star rating, total and last-12-months review counts, the count at each star, categories, contact details and whether the page is clai...",
        description:
            "Fetch a company's Trustpilot page by domain or URL: TrustScore, star rating, total and last-12-months review counts, the count at each star, categories, contact details and whether the page is claimed.",
        docsUrl: "https://getanyapi.com/api/trustpilot/company",
        categories: ["company-reviews"],
    },
    endpoint: "/trustpilot.company",
    request: { method: "POST", path: "/v1/run/trustpilot.company" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});
