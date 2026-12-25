// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Douyin Hashtag Videos",
        summary:
            "List public Douyin videos under a hashtag with engagement data, author details and pagination.",
        description:
            "List public Douyin videos under a hashtag with engagement data, author details and pagination.",
        docsUrl: "https://getanyapi.com/api/douyin/hashtag-videos",
        categories: ["douyin"],
    },
    endpoint: "/douyin.hashtag_videos",
    request: { method: "POST", path: "/v1/run/douyin.hashtag_videos" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.0012 },
            label: "pages",
        },
        estimate: ({ data }) => ({
            counts: { PAGE: data.input.body.pages ?? 1 },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                PAGE: utils.json.optionalNum(data.output, "$.costUsd") === 0
                    ? 0
                    : (data.input.body.pages ?? 1),
            },
        }),
    },
});
