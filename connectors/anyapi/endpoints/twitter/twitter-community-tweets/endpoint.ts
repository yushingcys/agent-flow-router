// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Twitter Community Tweets",
        summary: "List recent tweets posted in a Twitter/X community by URL.",
        description:
            "List recent tweets posted in a Twitter/X community by URL.",
        docsUrl: "https://getanyapi.com/api/x-twitter/community-tweets",
        categories: ["twitter"],
    },
    endpoint: "/twitter.community_tweets",
    request: { method: "POST", path: "/v1/run/twitter.community_tweets" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00045 },
            label: "request",
        },
    },
});
