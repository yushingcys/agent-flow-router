import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zSproutsProductQuery } from "./schema/inputs.ts";

/** GET /sprouts/product - Get Sprouts Product. */
export default defineEndpoint({
    meta: {
        displayName: "Get Sprouts Product",
        summary: "Get a Sprouts product's details, price and availability.",
        description:
            "Get a Sprouts product's details, price and availability. Returns product.",
        docsUrl: "https://litescrape.com/docs/sprouts-product",
        categories: ["sprouts"],
    },
    request: { method: "GET", path: "/sprouts/product" },
    input: { schema: { queryParams: zSproutsProductQuery } },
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
            const hit = ["product"].some((key) => {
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
