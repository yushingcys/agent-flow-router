import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zTiktokTrendingHashtagsQuery } from "./schema/inputs.ts";

/** GET /tiktok/trending-hashtags - List Trending TikTok Hashtags. */
export default defineEndpoint({
    meta: {
        displayName: "List Trending TikTok Hashtags",
        summary:
            "Read the public TikTok hashtag ranking by market, industry and period, with daily popularity and leading creators.",
        description:
            "Read the public TikTok hashtag ranking by market, industry and period, with daily popularity and leading creators. Returns hashtags.",
        docsUrl: "https://litescrape.com/docs/tiktok-trending-hashtags",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/tiktok/trending-hashtags" },
    input: { schema: { queryParams: zTiktokTrendingHashtagsQuery } },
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
            const hit = ["hashtags"].some((key) => {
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
