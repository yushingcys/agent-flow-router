// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Google News",
        summary:
            "Search Google News by keyword and get fresh articles (headlines, sources, links, and publish times) as clean JSON.",
        description:
            "Search Google News by keyword and get fresh articles (headlines, sources, links, and publish times) as clean JSON.",
        docsUrl: "https://getanyapi.com/api/google/news",
        categories: ["news-search"],
    },
    endpoint: "/google.news",
    request: { method: "POST", path: "/v1/run/google.news" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00099 },
            label: "request",
        },
    },
});
