// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Baidu Search",
        summary:
            "Run a Baidu web search and get the ranked organic results (position, title, destination URL, snippet, domain, publish date) as clean JSON, about 10 per page.",
        description:
            "Run a Baidu web search and get the ranked organic results (position, title, destination URL, snippet, domain, publish date) as clean JSON, about 10 per page. Page through deeper results with page.",
        docsUrl: "https://getanyapi.com/api/baidu/search",
        categories: ["web-search"],
    },
    endpoint: "/baidu.search",
    request: { method: "POST", path: "/v1/run/baidu.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0036 },
            label: "request",
        },
    },
});
