// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Reddit Comment Search",
        summary:
            "Search Reddit comments across all subreddits by keyword: text, author, score, time, subreddit and the post each is on.",
        description:
            "Search Reddit comments across all subreddits by keyword: text, author, score, time, subreddit and the post each is on.",
        docsUrl: "https://getanyapi.com/api/reddit/search-comments",
        categories: ["reddit"],
    },
    endpoint: "/reddit.search_comments",
    request: { method: "POST", path: "/v1/run/reddit.search_comments" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00282 },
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
