// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram User Posts",
        summary:
            "Get an Instagram user's posts by username: recent posts and reels with captions, like counts, and comment counts.",
        description:
            "Get an Instagram user's posts by username: recent posts and reels with captions, like counts, and comment counts.",
        docsUrl: "https://getanyapi.com/api/instagram/user-posts",
        categories: ["instagram"],
    },
    endpoint: "/instagram.user_posts",
    request: { method: "POST", path: "/v1/run/instagram.user_posts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00026 },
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
