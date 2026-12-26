import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zTiktokPlaylistVideosQuery } from "./schema/inputs.ts";

/** GET /tiktok/playlist-videos - List TikTok Playlist Videos. */
export default defineEndpoint({
    meta: {
        displayName: "List TikTok Playlist Videos",
        summary:
            "List the video previews shown on a public TikTok playlist page in playback order.",
        description:
            "List the video previews shown on a public TikTok playlist page in playback order. Includes positions, captions and displayed views. Direct video links are unavailable. Returns videos.",
        docsUrl: "https://litescrape.com/docs/tiktok-playlist-videos",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/tiktok/playlist-videos" },
    input: { schema: { queryParams: zTiktokPlaylistVideosQuery } },
    usage: {
        /** One Litescrape credit per call that returned a result group (the
         *  flat card cited in provider.ts). */
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "calls with results",
            description: "calls whose response carried a result group",
            consumes: { credit: "default", amount: 1 },
        },
        /** 1 when a documented result group is non-empty and the vendor's
         *  `billed` flag does not say the call was free. */
        evidence: ({ data, utils }) => {
            const hit = ["videos"].some((key) => {
                const value = utils.json.optionalGet(data.output, "$." + key);
                if (value === undefined || value === null) return false;
                return typeof value === "object"
                    ? Object.keys(value).length > 0
                    : value !== "";
            });
            const billed = utils.json.optionalGet(data.output, "$.billed");
            return { counts: { RESULT: hit && billed !== false ? 1 : 0 } };
        },
    },
});
