import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "Supadata: Get Media Metadata (YouTube, TikTok, IG, X, FB)",
        summary:
            "Fetch unified video and post metadata (title, author, stats, media, tags) from YouTube, TikTok, Instagram, X, or Facebook.",
        description:
            "Fetch metadata from any supported internet media including " +
            "YouTube, TikTok, Instagram, Twitter/X, and Facebook posts. " +
            "Returns unified metadata with predictable top-level fields and " +
            "platform-specific properties under `additionalData`.",
        docsUrl:
            "https://docs.supadata.ai/api-reference/endpoint/metadata/metadata",
        categories: ["youtube", "tiktok", "instagram", "twitter", "facebook"],
    },
    request: { method: "GET", path: "/v1/metadata" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
