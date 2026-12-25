// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Facebook Post Comments",
        summary:
            "List the comments on a Facebook post by URL with cursor pagination (text, author, reactions, reply count).",
        description:
            "List the comments on a Facebook post by URL with cursor pagination (text, author, reactions, reply count).",
        docsUrl: "https://getanyapi.com/api/facebook/post-comments",
        categories: ["facebook"],
        notes: ["Send at least one of: url, feedbackId."],
    },
    endpoint: "/facebook.post_comments",
    request: { method: "POST", path: "/v1/run/facebook.post_comments" },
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
