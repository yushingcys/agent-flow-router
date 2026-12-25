// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Post Quotes",
        summary:
            "List the quote posts of any public X (Twitter) post, by post URL, as structured records: author, text, and engagement, with cursor pagination.",
        description:
            "List the quote posts of any public X (Twitter) post, by post URL, as structured records: author, text, and engagement, with cursor pagination. Each call returns one page; follow nextCursor for more.",
        docsUrl: "https://getanyapi.com/api/x-twitter/quotes",
        categories: ["twitter"],
    },
    endpoint: "/twitter.quotes",
    request: { method: "POST", path: "/v1/run/twitter.quotes" },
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
