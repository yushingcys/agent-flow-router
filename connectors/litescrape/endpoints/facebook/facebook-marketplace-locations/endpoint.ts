import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zFacebookMarketplaceLocationsQuery } from "./schema/inputs.ts";

/** GET /facebook/marketplace-locations - Search Facebook Marketplace Locations. */
export default defineEndpoint({
    meta: {
        displayName: "Search Facebook Marketplace Locations",
        summary: "Look up Facebook Marketplace locations.",
        description: "Look up Facebook Marketplace locations. Returns places.",
        docsUrl: "https://litescrape.com/docs/facebook-marketplace-locations",
        categories: ["facebook"],
    },
    request: { method: "GET", path: "/facebook/marketplace-locations" },
    input: { schema: { queryParams: zFacebookMarketplaceLocationsQuery } },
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
            const hit = ["places"].some((key) => {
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
