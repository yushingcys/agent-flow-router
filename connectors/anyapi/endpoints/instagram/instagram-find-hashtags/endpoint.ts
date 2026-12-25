// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Hashtag Finder",
        summary:
            "Find Instagram hashtags by keyword: get the matching tags, usually around 55 per search, each with its name, link, post count, and tag id.",
        description:
            "Find Instagram hashtags by keyword: get the matching tags, usually around 55 per search, each with its name, link, post count, and tag id. To list the posts under a hashtag you already know, use instagram.search_hashtag.",
        docsUrl: "https://getanyapi.com/api/instagram/find-hashtags",
        categories: ["instagram"],
    },
    endpoint: "/instagram.find_hashtags",
    request: { method: "POST", path: "/v1/run/instagram.find_hashtags" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0011 },
            label: "request",
        },
    },
});
