// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Telegram Post Comments",
        summary:
            "List the comments under a public Telegram channel post by its t.me link: text, time, commenter and reactions, newest first.",
        description:
            "List the comments under a public Telegram channel post by its t.me link: text, time, commenter and reactions, newest first.",
        docsUrl: "https://getanyapi.com/api/telegram/post-comments",
        categories: ["telegram"],
    },
    endpoint: "/telegram.post_comments",
    request: { method: "POST", path: "/v1/run/telegram.post_comments" },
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
