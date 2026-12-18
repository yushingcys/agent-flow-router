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
                call: {
                    kind: UsageModelKind.PER_CALL,
                    consumes: { credit: "default", amount: 0.0001 },
                    label: "base fee",
                },
                results: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    consumes: { credit: "default", amount: 0.0001 },
                    label: "results",
                },
            },
        },
        estimate: ({ data }) => ({ counts: { results: 10 } }),
        evidence: ({ data, utils }) => ({
            counts: {
                results: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    10,
                ),
            },
        }),
    },
});
