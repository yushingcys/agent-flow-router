// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Facebook Profile Reels",
        summary:
            "List a Facebook page's reels by URL with cursor pagination (caption, view count, permalink, thumbnail).",
        description:
            "List a Facebook page's reels by URL with cursor pagination (caption, view count, permalink, thumbnail).",
        docsUrl: "https://getanyapi.com/api/facebook/profile-reels",
        categories: ["facebook"],
    },
    endpoint: "/facebook.profile_reels",
    request: { method: "POST", path: "/v1/run/facebook.profile_reels" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
