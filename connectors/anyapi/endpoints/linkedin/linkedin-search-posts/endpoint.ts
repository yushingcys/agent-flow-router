// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Post Search",
        summary:
            "Search public LinkedIn posts by keyword (text, link, publish date).",
        description:
            "Search public LinkedIn posts by keyword (text, link, publish date). Results come from search-engine matches over public LinkedIn posts and work best with English keywords.",
        docsUrl: "https://getanyapi.com/api/linkedin/search-posts",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.search_posts",
    request: { method: "POST", path: "/v1/run/linkedin.search_posts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
