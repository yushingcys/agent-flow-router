// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Bluesky User Posts",
        summary:
            "List a Bluesky account's recent posts (text, author handle, like, reply, and repost counts) by handle as clean JSON.",
        description:
            "List a Bluesky account's recent posts (text, author handle, like, reply, and repost counts) by handle as clean JSON.",
        docsUrl: "https://getanyapi.com/api/bluesky/user-posts",
        categories: ["bluesky"],
    },
    endpoint: "/bluesky.user_posts",
    request: { method: "POST", path: "/v1/run/bluesky.user_posts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00045 },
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
