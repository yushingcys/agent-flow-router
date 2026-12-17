// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Instagram: Get Reels By Audio Id",
        summary:
            "Fetches the reels Instagram exposes for an audio page like instagram.com/reels/audio/{audio_id}/.",
        description:
            "Fetches the reels Instagram exposes for an audio page like instagram.com/reels/audio/{audio_id}/. Pass the audio_id from that URL. Use cursor from the previous response to request the next page when Instagram returns one.",
        docsUrl: "https://docs.scrapecreators.com/v1/instagram/audio/reels",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/v1/instagram/audio/reels" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
