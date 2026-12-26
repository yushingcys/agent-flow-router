import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zAmazonSellerProductsQuery } from "./schema/inputs.ts";

/** GET /amazon/seller-products - List Amazon Seller Products. */
export default defineEndpoint({
    meta: {
        displayName: "List Amazon Seller Products",
        summary:
            "Browse products listed by an Amazon seller with prices, images and ratings when published.",
        description:
            "Browse products listed by an Amazon seller with prices, images and ratings when published. Returns products.",
        docsUrl: "https://litescrape.com/docs/amazon-seller-products",
        categories: ["amazon"],
    },
    request: { method: "GET", path: "/amazon/seller-products" },
    input: { schema: { queryParams: zAmazonSellerProductsQuery } },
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
