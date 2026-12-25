import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zFacebookAdQuery } from "./schema/inputs.ts";

/** GET /facebook/ad - Get Facebook Ad. */
export default defineEndpoint({
    meta: {
        displayName: "Get Facebook Ad",
        summary:
            "Look up a public Ad Library entry by ID or link, including its advertiser, creative variants, media and run dates.",
        description:
            "Look up a public Ad Library entry by ID or link, including its advertiser, creative variants, media and run dates. Returns ad.",
        docsUrl: "https://litescrape.com/docs/facebook-ad",
        categories: ["facebook", "ads"],
        notes: ["Pass at least one of `ad_id`, `url`."],
    },
    request: { method: "GET", path: "/facebook/ad" },
    input: { schema: { queryParams: zFacebookAdQuery } },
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
            const hit = ["ad"].some((key) => {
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
