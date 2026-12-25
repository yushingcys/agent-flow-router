// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Facebook Page Lookup",
        summary:
            "Look up Facebook Pages and profiles by name with Facebook's own quick search.",
        description:
            "Look up Facebook Pages and profiles by name with Facebook's own quick search. A name lookup that returns basic identity fields only: name, URL, profile image, Facebook id, and verified status. Matches can include personal profiles as well as Pages. For full Page details (category, followers, phone, website), use facebook.search_pages.",
        docsUrl: "https://getanyapi.com/api/facebook/page-lookup",
        categories: ["facebook"],
    },
    endpoint: "/facebook.page_lookup",
    request: { method: "POST", path: "/v1/run/facebook.page_lookup" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00975 },
            label: "request",
        },
    },
});
