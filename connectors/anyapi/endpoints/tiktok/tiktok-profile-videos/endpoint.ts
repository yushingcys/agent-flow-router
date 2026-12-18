// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Profile Videos",
        summary:
            "List a TikTok creator's recent videos (views, likes, comments) by handle with cursor pagination.",
        description:
            "List a TikTok creator's recent videos (views, likes, comments) by handle with cursor pagination.",
        docsUrl: "https://getanyapi.com/api/tiktok/profile-videos",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.profile_videos",
    request: { method: "POST", path: "/v1/run/tiktok.profile_videos" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0006 },
            label: "request",
        },
    },
});
