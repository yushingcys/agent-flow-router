import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zZillowSearchBody } from "./schema/inputs.ts";

/** POST /zillow/search - Search Zillow Homes. */
export default defineEndpoint({
    meta: {
        displayName: "Search Zillow Homes",
        summary:
            "Search public Zillow listings by location, map bounds or polygon, listing and home types, price, size and time on Zillow.",
        description:
            "Search public Zillow listings by location, map bounds or polygon, listing and home types, price, size and time on Zillow. Include pending homes, backup offers or rental rooms. Recently changed sorts one result page by published price changes and sales, with undated homes last. Returns properties.",
        docsUrl: "https://litescrape.com/docs/zillow-search",
        categories: ["real-estate"],
        notes: [
            "Pass exactly one of `q`, `map_bounds`, or `polygon`, and at most one of `property_type` or `property_types`.",
        ],
    },
    request: { method: "POST", path: "/zillow/search" },
    input: { schema: { body: zZillowSearchBody } },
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
