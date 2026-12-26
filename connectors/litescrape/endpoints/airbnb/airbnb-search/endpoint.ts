import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zAirbnbSearchQuery } from "./schema/inputs.ts";

/** GET /airbnb/search - Search Airbnb Stays. */
export default defineEndpoint({
    meta: {
        displayName: "Search Airbnb Stays",
        summary: "Search Airbnb stays by destination and dates.",
        description:
            "Search Airbnb stays by destination and dates. Returns organic_results.",
        docsUrl: "https://litescrape.com/docs/airbnb-search",
        categories: ["hotels"],
    },
    request: { method: "GET", path: "/airbnb/search" },
    input: { schema: { queryParams: zAirbnbSearchQuery } },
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
            const hit = ["organic_results"].some((key) => {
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
