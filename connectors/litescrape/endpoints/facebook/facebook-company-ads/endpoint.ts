import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zFacebookCompanyAdsQuery } from "./schema/inputs.ts";

/** GET /facebook/company-ads - List Facebook Company Ads. */
export default defineEndpoint({
    meta: {
        displayName: "List Facebook Company Ads",
        summary:
            "List a Facebook advertiser's public ads by Page ID or exact name, with creative variants and publishing platforms.",
        description:
            "List a Facebook advertiser's public ads by Page ID or exact name, with creative variants and publishing platforms. Returns ads.",
        docsUrl: "https://litescrape.com/docs/facebook-company-ads",
        categories: ["facebook", "ads"],
        notes: ["Pass at least one of `page_id`, `company_name`."],
    },
    request: { method: "GET", path: "/facebook/company-ads" },
    input: { schema: { queryParams: zFacebookCompanyAdsQuery } },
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
