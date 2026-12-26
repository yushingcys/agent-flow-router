// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Post Transcript",
        summary: "Get the spoken transcript of a LinkedIn video post by URL.",
        description:
            "Get the spoken transcript of a LinkedIn video post by URL.",
        docsUrl: "https://getanyapi.com/api/linkedin/post-transcript",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.post_transcript",
    request: { method: "POST", path: "/v1/run/linkedin.post_transcript" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
