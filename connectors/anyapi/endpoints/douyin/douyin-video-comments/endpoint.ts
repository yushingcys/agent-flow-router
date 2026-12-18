// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Douyin Video Comments",
        summary:
            "List public comments on a Douyin video with author and engagement data.",
        description:
            "List public comments on a Douyin video with author and engagement data.",
        docsUrl: "https://getanyapi.com/api/douyin/video-comments",
        categories: ["douyin"],
    },
    endpoint: "/douyin.video_comments",
    request: { method: "POST", path: "/v1/run/douyin.video_comments" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
