import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zGoogleShoppingMerchantUrlsBody } from "./schema/inputs.ts";

/** POST /google/shopping/merchant-urls - Get Google Shopping Merchant URLs. */
export default defineEndpoint({
    meta: {
        displayName: "Get Google Shopping Merchant URLs",
        summary: "Get direct merchant URLs for Google Shopping offers.",
        description:
            "Get direct merchant URLs for Google Shopping offers. Returns results.",
        docsUrl: "https://litescrape.com/docs/google-shopping-merchant-urls",
        categories: ["google-shopping"],
    },
    endpoint: "/google/shopping-merchant-urls",
    request: { method: "POST", path: "/google/shopping/merchant-urls" },
    input: { schema: { body: zGoogleShoppingMerchantUrlsBody } },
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
            const hit = ["results"].some((key) => {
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
