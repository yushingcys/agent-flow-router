// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Facebook Post Search",
        summary:
            "Search public Facebook posts by keyword, optionally filtered by location, and get structured post records (text, author, engagement).",
        description:
            "Search public Facebook posts by keyword, optionally filtered by location, and get structured post records (text, author, engagement).",
        docsUrl: "https://getanyapi.com/api/facebook/search-posts",
        categories: ["facebook"],
    },
    endpoint: "/facebook.search_posts",
    request: { method: "POST", path: "/v1/run/facebook.search_posts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0104 },
            label: "request",
        },
    },
});
