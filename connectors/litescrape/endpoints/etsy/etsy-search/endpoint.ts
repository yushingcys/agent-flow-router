import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zEtsySearchQuery } from "./schema/inputs.ts";

/** GET /etsy/search - Search Etsy Listings. */
export default defineEndpoint({
    meta: {
        displayName: "Search Etsy Listings",
        summary:
            "Search public Etsy US marketplace listings with price bounds, sorting and pagination when Etsy reports more pages.",
        description:
            "Search public Etsy US marketplace listings with price bounds, sorting and pagination when Etsy reports more pages. Returns products.",
        docsUrl: "https://litescrape.com/docs/etsy-search",
        categories: ["etsy"],
    },
    request: { method: "GET", path: "/etsy/search" },
    input: { schema: { queryParams: zEtsySearchQuery } },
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
            const hit = ["products"].some((key) => {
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
