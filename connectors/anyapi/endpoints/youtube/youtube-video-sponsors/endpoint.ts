// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI YouTube Video Sponsors",
        summary:
            "Detect suspected sponsors and paid promotions in a YouTube video by URL (sponsor names, websites, confidence).",
        description:
            "Detect suspected sponsors and paid promotions in a YouTube video by URL (sponsor names, websites, confidence).",
        docsUrl: "https://getanyapi.com/api/youtube/video-sponsors",
        categories: ["youtube"],
    },
    endpoint: "/youtube.video_sponsors",
    request: { method: "POST", path: "/v1/run/youtube.video_sponsors" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
