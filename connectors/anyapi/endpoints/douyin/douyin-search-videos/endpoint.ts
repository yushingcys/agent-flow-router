// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Douyin Video Search",
        summary:
            "Search public Douyin videos by keyword with sorting, time, duration, and content filters.",
        description:
            "Search public Douyin videos by keyword with sorting, time, duration, and content filters.",
        docsUrl: "https://getanyapi.com/api/douyin/search-videos",
        categories: ["douyin"],
    },
    endpoint: "/douyin.search_videos",
    request: { method: "POST", path: "/v1/run/douyin.search_videos" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.012 },
            label: "request",
        },
    },
});
