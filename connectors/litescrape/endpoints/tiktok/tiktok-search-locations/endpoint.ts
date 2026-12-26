import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zTiktokSearchLocationsQuery } from "./schema/inputs.ts";

/** GET /tiktok/search-locations - Search TikTok Locations. */
export default defineEndpoint({
    meta: {
        displayName: "Search TikTok Locations",
        summary:
            "Find places tagged in up to six popular public TikTok videos for a topic.",
        description:
            "Find places tagged in up to six popular public TikTok videos for a topic. Matches include a place ID, available address and category details, and a link to a tagged video. Returns locations.",
        docsUrl: "https://litescrape.com/docs/tiktok-search-locations",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/tiktok/search-locations" },
    input: { schema: { queryParams: zTiktokSearchLocationsQuery } },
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
            const hit = ["locations"].some((key) => {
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
