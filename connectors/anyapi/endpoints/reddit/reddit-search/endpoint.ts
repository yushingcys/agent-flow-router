// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Reddit Search",
        summary: "Search Reddit posts across all subreddits by query.",
        description:
            "Search Reddit posts across all subreddits by query. To page through results, add nextCursor to requireFields on the first request: without it the cheapest source serves, and it may return nextCursor null, which means there is no next page to ask for.",
        docsUrl: "https://getanyapi.com/api/reddit/search",
        categories: ["reddit"],
    },
    endpoint: "/reddit.search",
    request: { method: "POST", path: "/v1/run/reddit.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00035 },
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
