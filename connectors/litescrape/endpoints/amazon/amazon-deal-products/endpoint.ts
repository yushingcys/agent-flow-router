import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zAmazonDealProductsQuery } from "./schema/inputs.ts";

/** GET /amazon/deal-products - List Amazon Deal Products. */
export default defineEndpoint({
    meta: {
        displayName: "List Amazon Deal Products",
        summary: "Get products and variations included in an Amazon deal.",
        description:
            "Get products and variations included in an Amazon deal. Returns deals.",
        docsUrl: "https://litescrape.com/docs/amazon-deal-products",
        categories: ["amazon"],
    },
    request: { method: "GET", path: "/amazon/deal-products" },
    input: { schema: { queryParams: zAmazonDealProductsQuery } },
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
            const hit = ["deals"].some((key) => {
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
