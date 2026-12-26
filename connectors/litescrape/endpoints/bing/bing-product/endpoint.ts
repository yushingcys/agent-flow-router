import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBingProductQuery } from "./schema/inputs.ts";

/** GET /bing/product - Get Bing Shopping Product. */
export default defineEndpoint({
    meta: {
        displayName: "Get Bing Shopping Product",
        summary:
            "Get a Bing Shopping product's details using its product token.",
        description:
            "Get a Bing Shopping product's details using its product token. Returns product_results and buying_options.",
        docsUrl: "https://litescrape.com/docs/bing-product",
        categories: ["web-search"],
    },
    request: { method: "GET", path: "/bing/product" },
    input: { schema: { queryParams: zBingProductQuery } },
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
            const hit = ["product_results", "buying_options"].some((key) => {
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
