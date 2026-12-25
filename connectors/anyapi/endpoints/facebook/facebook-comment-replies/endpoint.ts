// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Facebook Comment Replies",
        summary:
            "List the replies to a Facebook post comment (text, author, reactions, and timestamps) as normalized JSON.",
        description:
            "List the replies to a Facebook post comment (text, author, reactions, and timestamps) as normalized JSON.",
        docsUrl: "https://getanyapi.com/api/facebook/comment-replies",
        categories: ["facebook"],
    },
    endpoint: "/facebook.comment_replies",
    request: { method: "POST", path: "/v1/run/facebook.comment_replies" },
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
