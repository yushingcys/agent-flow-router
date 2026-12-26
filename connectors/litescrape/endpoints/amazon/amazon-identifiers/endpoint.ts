import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zAmazonIdentifiersQuery } from "./schema/inputs.ts";

/** GET /amazon/identifiers - Look Up Amazon Identifiers. */
export default defineEndpoint({
    meta: {
        displayName: "Look Up Amazon Identifiers",
        summary:
            "Find GTIN, UPC, EAN, and ISBN identifiers for an ASIN, or look up products by barcode.",
        description:
            "Find GTIN, UPC, EAN, and ISBN identifiers for an ASIN, or look up products by barcode. Returns identifiers and products.",
        docsUrl: "https://litescrape.com/docs/amazon-identifiers",
        categories: ["amazon"],
    },
    request: { method: "GET", path: "/amazon/identifiers" },
    input: { schema: { queryParams: zAmazonIdentifiersQuery } },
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
            const hit = ["identifiers", "products"].some((key) => {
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
