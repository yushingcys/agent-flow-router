// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI YouTube Video Comments",
        summary:
            "List the comments on a YouTube video or Short by URL with cursor pagination (text, author, likes, reply count).",
        description:
            "List the comments on a YouTube video or Short by URL with cursor pagination (text, author, likes, reply count).",
        docsUrl: "https://getanyapi.com/api/youtube/video-comments",
        categories: ["youtube"],
    },
    endpoint: "/youtube.video_comments",
    request: { method: "POST", path: "/v1/run/youtube.video_comments" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00025 },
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
