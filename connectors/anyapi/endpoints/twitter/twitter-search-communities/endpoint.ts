// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Community Search",
        summary:
            "Search X (Twitter) communities by keyword and get their id, name, topic, and member count with cursor pagination.",
        description:
            "Search X (Twitter) communities by keyword and get their id, name, topic, and member count with cursor pagination. This is how you find a community URL to pass to twitter.community or twitter.community_tweets.",
        docsUrl: "https://getanyapi.com/api/x-twitter/search-communities",
        categories: ["twitter"],
    },
    endpoint: "/twitter.search_communities",
    request: { method: "POST", path: "/v1/run/twitter.search_communities" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                pages: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.PAGE,
                    consumes: { credit: "default", amount: 0.0001 },
                    label: "pages",
                },
                results: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    consumes: { credit: "default", amount: 0.0001 },
                    label: "results",
                },
            },
        },
        estimate: ({ data }) => ({
            counts: {
                pages: data.input.body.pages ?? 1,
                results: 10 * (data.input.body.pages ?? 1),
            },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                pages: utils.json.optionalNum(data.output, "$.costUsd") === 0
                    ? 0
                    : (data.input.body.pages ?? 1),
                results: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    10 * (data.input.body.pages ?? 1),
                ),
            },
        }),
    },
});
