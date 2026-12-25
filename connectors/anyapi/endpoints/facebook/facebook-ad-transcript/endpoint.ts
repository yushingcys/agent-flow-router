// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Facebook Ad Transcript",
        summary:
            "Get the spoken-word transcript of a Meta Ad Library video ad by ad ID or URL, for videos of up to two minutes.",
        description:
            "Get the spoken-word transcript of a Meta Ad Library video ad by ad ID or URL, for videos of up to two minutes. A longer video can come back not found with reason too_long.",
        docsUrl: "https://getanyapi.com/api/facebook/ad-transcript",
        categories: ["facebook"],
    },
    endpoint: "/facebook.ad_transcript",
    request: { method: "POST", path: "/v1/run/facebook.ad_transcript" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
