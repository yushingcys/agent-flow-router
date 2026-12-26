// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Photos",
        summary:
            "Get every image in a TikTok photo-mode (slideshow) post by URL, in order, with pixel dimensions.",
        description:
            "Get every image in a TikTok photo-mode (slideshow) post by URL, in order, with pixel dimensions. Every image comes without TikTok's watermark, and the watermarked version of each is included too when the serving source has it. Videos carry no images - use tiktok.video_download for those.",
        docsUrl: "https://getanyapi.com/api/tiktok/photos",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.photos",
    request: { method: "POST", path: "/v1/run/tiktok.photos" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00012 },
            label: "request",
        },
    },
});
