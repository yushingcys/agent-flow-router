// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Twitter Community Tweets",
        summary:
            "List tweets posted in a Twitter/X community by URL: top tweets by default, or the newest with sort=latest.",
        description:
            "List tweets posted in a Twitter/X community by URL: top tweets by default, or the newest with sort=latest.",
        docsUrl: "https://getanyapi.com/api/x-twitter/community-tweets",
        categories: ["twitter"],
    },
    endpoint: "/twitter.community_tweets",
    request: { method: "POST", path: "/v1/run/twitter.community_tweets" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00049 },
            label: "request",
        },
    },
});
