import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zFacebookMarketplaceBrowseQuery } from "./schema/inputs.ts";

/** GET /facebook/marketplace-browse - Browse Facebook Marketplace. */
export default defineEndpoint({
    meta: {
        displayName: "Browse Facebook Marketplace",
        summary:
            "Browse Facebook Marketplace listings or search by location, price, availability, condition and delivery method.",
        description:
            "Browse Facebook Marketplace listings or search by location, price, availability, condition and delivery method. Returns listings.",
        docsUrl: "https://litescrape.com/docs/facebook-marketplace-browse",
        categories: ["facebook"],
        notes: [
            "Pass `location`, or `latitude` with `longitude`. The price, condition, sort, and age filters apply to a keyword `query` only.",
        ],
    },
    request: { method: "GET", path: "/facebook/marketplace-browse" },
    input: { schema: { queryParams: zFacebookMarketplaceBrowseQuery } },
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
            const hit = ["listings"].some((key) => {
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
