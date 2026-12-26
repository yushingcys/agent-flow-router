// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Facebook Post Transcript",
        summary:
            "Get the transcript of any public Facebook video post by URL as normalized JSON: what is said in videos of up to two minutes, and for longer videos the captions Facebook shows.",
        description:
            "Get the transcript of any public Facebook video post by URL as normalized JSON: what is said in videos of up to two minutes, and for longer videos the captions Facebook shows. A longer video without captions can come back not found with reason too_long.",
        docsUrl: "https://getanyapi.com/api/facebook/post-transcript",
        categories: ["facebook"],
    },
    endpoint: "/facebook.post_transcript",
    request: { method: "POST", path: "/v1/run/facebook.post_transcript" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
