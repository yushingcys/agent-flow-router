// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Reddit Post Transcript",
        summary:
            "Extract the spoken transcript from a Reddit video post by URL.",
        description:
            "Extract the spoken transcript from a Reddit video post by URL.",
        docsUrl: "https://getanyapi.com/api/reddit/post-transcript",
        categories: ["reddit"],
    },
    endpoint: "/reddit.post_transcript",
    request: { method: "POST", path: "/v1/run/reddit.post_transcript" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
