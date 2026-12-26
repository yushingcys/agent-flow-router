import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zInstagramSearchReelsQuery } from "./schema/inputs.ts";

/** GET /instagram/search-reels - Search Instagram Reels. */
export default defineEndpoint({
    meta: {
        displayName: "Search Instagram Reels",
        summary: "Search Reel captions on one public Instagram topic page.",
        description:
            "Search Reel captions on one public Instagram topic page. Matches contain all query words or the words joined together. Results include the creator, caption, hashtags, Reel link and visible play count. Use the minimum play count to filter results. Returns reels.",
        docsUrl: "https://litescrape.com/docs/instagram-search-reels",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/instagram/search-reels" },
    input: { schema: { queryParams: zInstagramSearchReelsQuery } },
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
            const hit = ["reels"].some((key) => {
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
