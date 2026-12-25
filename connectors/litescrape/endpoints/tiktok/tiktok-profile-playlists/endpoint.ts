import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zTiktokProfilePlaylistsQuery } from "./schema/inputs.ts";

/** GET /tiktok/profile-playlists - List TikTok Profile Playlists. */
export default defineEndpoint({
    meta: {
        displayName: "List TikTok Profile Playlists",
        summary:
            "List public playlists shown on a TikTok profile, with names, links and displayed post counts.",
        description:
            "List public playlists shown on a TikTok profile, with names, links and displayed post counts. Returns playlists.",
        docsUrl: "https://litescrape.com/docs/tiktok-profile-playlists",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/tiktok/profile-playlists" },
    input: { schema: { queryParams: zTiktokProfilePlaylistsQuery } },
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
            const hit = ["playlists"].some((key) => {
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
