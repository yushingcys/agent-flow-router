// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Post Reposters",
        summary:
            "List the accounts that reposted (retweeted) any public X (Twitter) post, by post URL, with cursor pagination.",
        description:
            "List the accounts that reposted (retweeted) any public X (Twitter) post, by post URL, with cursor pagination. Each call returns one page of accounts; follow nextCursor for more. X shows only part of a large repost list.",
        docsUrl: "https://getanyapi.com/api/x-twitter/retweeters",
        categories: ["twitter"],
    },
    endpoint: "/twitter.retweeters",
    request: { method: "POST", path: "/v1/run/twitter.retweeters" },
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
