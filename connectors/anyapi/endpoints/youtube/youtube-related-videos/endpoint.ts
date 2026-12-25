// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI YouTube Related Videos",
        summary:
            "List the videos YouTube recommends for a video or Short URL, in YouTube's order.",
        description:
            "List the videos YouTube recommends for a video or Short URL, in YouTube's order. Results exclude the separate Shorts shelf.",
        docsUrl: "https://getanyapi.com/api/youtube/related-videos",
        categories: ["youtube"],
    },
    endpoint: "/youtube.related_videos",
    request: { method: "POST", path: "/v1/run/youtube.related_videos" },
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
