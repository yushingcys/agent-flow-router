import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zAmazonBestsellersQuery } from "./schema/inputs.ts";

/** GET /amazon/bestsellers - List Amazon Best Sellers. */
export default defineEndpoint({
    meta: {
        displayName: "List Amazon Best Sellers",
        summary:
            "Browse a ranked Amazon chart by department, category and storefront.",
        description:
            "Browse a ranked Amazon chart by department, category and storefront. Returns products.",
        docsUrl: "https://litescrape.com/docs/amazon-bestsellers",
        categories: ["amazon"],
    },
    request: { method: "GET", path: "/amazon/bestsellers" },
    input: { schema: { queryParams: zAmazonBestsellersQuery } },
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
