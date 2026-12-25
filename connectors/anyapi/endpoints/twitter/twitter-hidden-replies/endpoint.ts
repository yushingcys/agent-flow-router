// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Hidden Replies",
        summary:
            "List the replies the author of any public X (Twitter) post has hidden, by post URL, as structured records: author, text, and engagement, with cursor pagination.",
        description:
            "List the replies the author of any public X (Twitter) post has hidden, by post URL, as structured records: author, text, and engagement, with cursor pagination. A post with no hidden replies returns an empty list.",
        docsUrl: "https://getanyapi.com/api/x-twitter/hidden-replies",
        categories: ["twitter"],
    },
    endpoint: "/twitter.hidden_replies",
    request: { method: "POST", path: "/v1/run/twitter.hidden_replies" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.0007 },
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
