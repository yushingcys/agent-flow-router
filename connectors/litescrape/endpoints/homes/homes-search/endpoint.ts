import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zHomesSearchQuery } from "./schema/inputs.ts";

/** GET /homes/search - Search Homes.com Listings. */
export default defineEndpoint({
    meta: {
        displayName: "Search Homes.com Listings",
        summary: "Search Homes.com listings from a search URL.",
        description:
            "Search Homes.com listings from a search URL. Returns properties.",
        docsUrl: "https://litescrape.com/docs/homes-search",
        categories: ["real-estate"],
    },
    request: { method: "GET", path: "/homes/search" },
    input: { schema: { queryParams: zHomesSearchQuery } },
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
            const hit = ["properties"].some((key) => {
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
