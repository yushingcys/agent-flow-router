// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Profile Videos",
        summary:
            "Get a TikTok user's videos by username: a creator's recent videos with view, like, and comment counts.",
        description:
            "Get a TikTok user's videos by username: a creator's recent videos with view, like, and comment counts.",
        docsUrl: "https://getanyapi.com/api/tiktok/profile-videos",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.profile_videos",
    request: { method: "POST", path: "/v1/run/tiktok.profile_videos" },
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
