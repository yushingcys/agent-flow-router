// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Post Comments",
        summary:
            "Get Instagram comments: list the comments on an Instagram post or reel by URL, with text, author, and likes.",
        description:
            "Get Instagram comments: list the comments on an Instagram post or reel by URL, with text, author, and likes.",
        docsUrl: "https://getanyapi.com/api/instagram/post-comments",
        categories: ["instagram"],
    },
    endpoint: "/instagram.post_comments",
    request: { method: "POST", path: "/v1/run/instagram.post_comments" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00049 },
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
