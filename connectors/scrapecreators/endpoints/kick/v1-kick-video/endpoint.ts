// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Kick: Video (VOD)",
        summary: "Gets details for a public Kick replay (VOD).",
        description:
            "Gets details for a public Kick replay (VOD). `video.video_url` is a Kick-hosted HLS (`.m3u8`) playlist for streaming the full replay, not an MP4 download. `video.expires_at` is the replay expiration time reported by Kick, when available. `video.view_count` is the exact count and `video.category` contains the category ID, name, and slug; either can be null when unavailable. A successful lookup costs 1 credit. Invalid URLs (400), missing VODs (404), and upstream lookup failures (503) cost 0 credits.",
        docsUrl: "https://docs.scrapecreators.com/v1/kick/video",
        categories: ["kick"],
    },
    request: { method: "GET", path: "/v1/kick/video" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
