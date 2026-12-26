// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Tagged Posts",
        summary:
            "List the posts an Instagram user is tagged in, with cursor pagination (author, caption, likes, comments).",
        description:
            "List the posts an Instagram user is tagged in, with cursor pagination (author, caption, likes, comments).",
        docsUrl: "https://getanyapi.com/api/instagram/tagged-posts",
        categories: ["instagram"],
    },
    endpoint: "/instagram.tagged_posts",
    request: { method: "POST", path: "/v1/run/instagram.tagged_posts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00187 },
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
