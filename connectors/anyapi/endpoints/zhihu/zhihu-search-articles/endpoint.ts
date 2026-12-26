// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Zhihu Article Search",
        summary:
            "Search public Zhihu articles by keyword with normalized author and engagement data.",
        description:
            "Search public Zhihu articles by keyword with normalized author and engagement data. Each article comes with its full text or, when that is not available, with an excerpt only.",
        docsUrl: "https://getanyapi.com/api/zhihu/search-articles",
        categories: ["zhihu"],
    },
    endpoint: "/zhihu.search_articles",
    request: { method: "POST", path: "/v1/run/zhihu.search_articles" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
