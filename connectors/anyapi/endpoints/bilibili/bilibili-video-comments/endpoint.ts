// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Bilibili Video Comments",
        summary:
            "List the top-level comments on a public Bilibili video, hottest first, with text, author, publish time, likes and reply count, one page of up to 20 per call.",
        description:
            "List the top-level comments on a public Bilibili video, hottest first, with text, author, publish time, likes and reply count, one page of up to 20 per call.",
        docsUrl: "https://getanyapi.com/api/bilibili/video-comments",
        categories: ["bilibili"],
    },
    endpoint: "/bilibili.video_comments",
    request: { method: "POST", path: "/v1/run/bilibili.video_comments" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00085 },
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
