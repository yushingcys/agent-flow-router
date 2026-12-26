import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zAmazonOffersQuery } from "./schema/inputs.ts";

/** GET /amazon/offers - Compare Amazon Offers. */
export default defineEndpoint({
    meta: {
        displayName: "Compare Amazon Offers",
        summary:
            "Compare Amazon offers by seller, price, condition and delivery, with the featured offer listed separately.",
        description:
            "Compare Amazon offers by seller, price, condition and delivery, with the featured offer listed separately. Returns featured_offer and offers.",
        docsUrl: "https://litescrape.com/docs/amazon-offers",
        categories: ["amazon"],
    },
    request: { method: "GET", path: "/amazon/offers" },
    input: { schema: { queryParams: zAmazonOffersQuery } },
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
            const hit = ["featured_offer", "offers"].some((key) => {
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
