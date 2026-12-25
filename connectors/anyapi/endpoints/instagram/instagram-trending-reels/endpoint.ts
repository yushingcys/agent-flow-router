// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Trending Reels",
        summary: "List currently trending Instagram reels.",
        description:
            "List currently trending Instagram reels. Instagram does not return play counts on this feed.",
        docsUrl: "https://getanyapi.com/api/instagram/trending-reels",
        categories: ["instagram"],
    },
    endpoint: "/instagram.trending_reels",
    request: { method: "POST", path: "/v1/run/instagram.trending_reels" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
