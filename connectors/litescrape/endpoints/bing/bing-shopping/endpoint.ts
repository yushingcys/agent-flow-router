import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBingShoppingQuery } from "./schema/inputs.ts";

/** GET /bing/shopping - Search Bing Shopping. */
export default defineEndpoint({
    meta: {
        displayName: "Search Bing Shopping",
        summary: "Search Bing Shopping products.",
        description: "Search Bing Shopping products. Returns shopping_results.",
        docsUrl: "https://litescrape.com/docs/bing-shopping",
        categories: ["web-search"],
        notes: ["Pass at most one of `mkt` or `cc`."],
    },
    request: { method: "GET", path: "/bing/shopping" },
    input: { schema: { queryParams: zBingShoppingQuery } },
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
            const hit = ["shopping_results"].some((key) => {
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
