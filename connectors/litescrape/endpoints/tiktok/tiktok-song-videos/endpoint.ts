import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zTiktokSongVideosQuery } from "./schema/inputs.ts";

/** GET /tiktok/song-videos - List TikTok Song Videos. */
export default defineEndpoint({
    meta: {
        displayName: "List TikTok Song Videos",
        summary: "Page through TikTok posts that use a sound.",
        description:
            "Page through TikTok posts that use a sound. Returns items.",
        docsUrl: "https://litescrape.com/docs/tiktok-song-videos",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/tiktok/song-videos" },
    input: { schema: { queryParams: zTiktokSongVideosQuery } },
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
            const hit = ["items"].some((key) => {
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
