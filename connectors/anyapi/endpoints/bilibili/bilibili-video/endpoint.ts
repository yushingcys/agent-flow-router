// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Bilibili Video",
        summary:
            "Fetch one public Bilibili video by URL or BV id with title, description, uploader, duration, cover and view, like, comment, danmaku, favorite, coin and share counts.",
        description:
            "Fetch one public Bilibili video by URL or BV id with title, description, uploader, duration, cover and view, like, comment, danmaku, favorite, coin and share counts.",
        docsUrl: "https://getanyapi.com/api/bilibili/video",
        categories: ["bilibili"],
    },
    endpoint: "/bilibili.video",
    request: { method: "POST", path: "/v1/run/bilibili.video" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});
