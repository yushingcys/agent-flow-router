import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zAmazonShopQuery } from "./schema/inputs.ts";

/** GET /amazon/shop - Get Amazon Creator Shop. */
export default defineEndpoint({
    meta: {
        displayName: "Get Amazon Creator Shop",
        summary: "Get an Amazon creator storefront.",
        description:
            "Get an Amazon creator storefront. Returns creator, lists, videos, curations, and trending_picks.",
        docsUrl: "https://litescrape.com/docs/amazon-shop",
        categories: ["amazon"],
    },
    request: { method: "GET", path: "/amazon/shop" },
    input: { schema: { queryParams: zAmazonShopQuery } },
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
            const hit = [
                "creator",
                "lists",
                "videos",
                "curations",
                "trending_picks",
            ].some((key) => {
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
