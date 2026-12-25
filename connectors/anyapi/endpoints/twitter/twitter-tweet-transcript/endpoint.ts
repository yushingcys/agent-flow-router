// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Twitter Tweet Transcript",
        summary:
            "Extract the spoken transcript from a Twitter/X video tweet by URL, for videos of up to two minutes.",
        description:
            "Extract the spoken transcript from a Twitter/X video tweet by URL, for videos of up to two minutes. A longer video can come back not found with reason too_long.",
        docsUrl: "https://getanyapi.com/api/x-twitter/tweet-transcript",
        categories: ["twitter"],
    },
    endpoint: "/twitter.tweet_transcript",
    request: { method: "POST", path: "/v1/run/twitter.tweet_transcript" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
