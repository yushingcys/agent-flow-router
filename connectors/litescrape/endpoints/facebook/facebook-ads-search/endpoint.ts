import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zFacebookAdsSearchQuery } from "./schema/inputs.ts";

/** GET /facebook/ads-search - Search Facebook Ads. */
export default defineEndpoint({
    meta: {
        displayName: "Search Facebook Ads",
        summary:
            "Find Ad Library records by keyword, phrase or numeric advertiser Page ID. Defaults to active ads in the United States and supports country, date, language, format and status filters.",
        description:
            "Find Ad Library records by keyword, phrase or numeric advertiser Page ID. Defaults to active ads in the United States and supports country, date, language, format and status filters. Returns ads.",
        docsUrl: "https://litescrape.com/docs/facebook-ads-search",
        categories: ["facebook", "ads"],
    },
    request: { method: "GET", path: "/facebook/ads-search" },
    input: { schema: { queryParams: zFacebookAdsSearchQuery } },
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
            const hit = ["ads"].some((key) => {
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
