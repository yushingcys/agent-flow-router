// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Naver Search",
        summary:
            "Run a Naver web search, Korea's leading search engine, and get the ranked web results (position, title, URL, snippet, display URL, domain, site name, site icon) as clean JSON, 15 per page.",
        description:
            "Run a Naver web search, Korea's leading search engine, and get the ranked web results (position, title, URL, snippet, display URL, domain, site name, site icon) as clean JSON, 15 per page. Page through deeper results with page.",
        docsUrl: "https://getanyapi.com/api/naver/search",
        categories: ["web-search"],
    },
    endpoint: "/naver.search",
    request: { method: "POST", path: "/v1/run/naver.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0005 },
            label: "request",
        },
    },
});
