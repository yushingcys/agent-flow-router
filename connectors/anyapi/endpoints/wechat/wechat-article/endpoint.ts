// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI WeChat Article",
        summary:
            "Read one WeChat Official Account article by its link: title, account, author, summary, cover image, publish time, full text, IP region and original-content flag.",
        description:
            "Read one WeChat Official Account article by its link: title, account, author, summary, cover image, publish time, full text, IP region and original-content flag.",
        docsUrl: "https://getanyapi.com/api/wechat/article",
        categories: ["wechat"],
    },
    endpoint: "/wechat.article",
    request: { method: "POST", path: "/v1/run/wechat.article" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
            label: "request",
        },
    },
});
