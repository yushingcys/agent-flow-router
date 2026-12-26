import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zInstagramSearchAudioQuery } from "./schema/inputs.ts";

/** GET /instagram/search-audio - Search Instagram Audio. */
export default defineEndpoint({
    meta: {
        displayName: "Search Instagram Audio",
        summary:
            "Find music and original audio by title or artist on one public Instagram topic page.",
        description:
            "Find music and original audio by title or artist on one public Instagram topic page. Each match includes an audio ID, an audio link and an example Reel. Use the ID with Instagram Audio Reels. Returns tracks.",
        docsUrl: "https://litescrape.com/docs/instagram-search-audio",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/instagram/search-audio" },
    input: { schema: { queryParams: zInstagramSearchAudioQuery } },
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
            const hit = ["tracks"].some((key) => {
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
