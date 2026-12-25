import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zAmazonSearchQuery } from "./schema/inputs.ts";

/** GET /amazon/search - Search Amazon. */
export default defineEndpoint({
    meta: {
        displayName: "Search Amazon",
        summary: "Search Amazon products.",
        description:
            "Search Amazon products. Returns organic_results and product_ads.",
        docsUrl: "https://litescrape.com/docs/amazon-search",
        categories: ["amazon"],
        notes: ["Pass at least one of `k`, `node`."],
    },
    request: { method: "GET", path: "/amazon/search" },
    input: { schema: { queryParams: zAmazonSearchQuery } },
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
            const hit = ["organic_results", "product_ads"].some((key) => {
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
