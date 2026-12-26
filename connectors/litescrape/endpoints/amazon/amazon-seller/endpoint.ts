import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zAmazonSellerQuery } from "./schema/inputs.ts";

/** GET /amazon/seller - Get Amazon Seller. */
export default defineEndpoint({
    meta: {
        displayName: "Get Amazon Seller",
        summary:
            "Get an Amazon seller's public profile and feedback totals for the selected storefront.",
        description:
            "Get an Amazon seller's public profile and feedback totals for the selected storefront. Returns seller.",
        docsUrl: "https://litescrape.com/docs/amazon-seller",
        categories: ["amazon"],
    },
    request: { method: "GET", path: "/amazon/seller" },
    input: { schema: { queryParams: zAmazonSellerQuery } },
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
            const hit = ["seller"].some((key) => {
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
