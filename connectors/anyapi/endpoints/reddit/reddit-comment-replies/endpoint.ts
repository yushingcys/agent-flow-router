// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Reddit Comment Replies",
        summary:
            "List the replies under one Reddit comment, by the comment's permalink: text, author, score, time and depth.",
        description:
            "List the replies under one Reddit comment, by the comment's permalink: text, author, score, time and depth.",
        docsUrl: "https://getanyapi.com/api/reddit/comment-replies",
        categories: ["reddit"],
    },
    endpoint: "/reddit.comment_replies",
    request: { method: "POST", path: "/v1/run/reddit.comment_replies" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00375 },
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
