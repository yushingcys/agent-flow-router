// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI WeChat Article Stats",
        summary:
            "Get the engagement counts of one WeChat Official Account article by its link: reads, likes, watching, shares, saves and comments.",
        description:
            "Get the engagement counts of one WeChat Official Account article by its link: reads, likes, watching, shares, saves and comments.",
        docsUrl: "https://getanyapi.com/api/wechat/article-stats",
        categories: ["wechat"],
    },
    endpoint: "/wechat.article_stats",
    request: { method: "POST", path: "/v1/run/wechat.article_stats" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
            label: "request",
        },
    },
});
