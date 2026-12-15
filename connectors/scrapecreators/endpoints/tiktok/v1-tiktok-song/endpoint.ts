// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators TikTok: Get Song Details",
        summary:
            "Fetches detailed metadata for a specific TikTok sound or song by its clipId.",
        description:
            'Fetches detailed metadata for a specific TikTok sound or song by its clipId. Returns `music_info` with `title`, `author`, `album`, `duration`, `user_count`, `play_url`, cover art, and artist details. Use the `clipId` from a sound URL or from the popular songs endpoint. `music_info.user_count` is TikTok\'s count of videos using that exact sound, not a count of unique users. The app\'s "Posts" count can group videos under the linked "Contains" song. This endpoint doesn\'t return that grouped total.',
        docsUrl: "https://docs.scrapecreators.com/v1/tiktok/song",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/v1/tiktok/song" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
