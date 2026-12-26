import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zFacebookPageReviewsQuery } from "./schema/inputs.ts";

/** GET /facebook/page-reviews - List Facebook Page Reviews. */
export default defineEndpoint({
    meta: {
        displayName: "List Facebook Page Reviews",
        summary:
            "Read public Facebook Page recommendations by name, ID or URL, with date filters, headline, recommendation status and public reactions.",
        description:
            "Read public Facebook Page recommendations by name, ID or URL, with date filters, headline, recommendation status and public reactions. Returns reviews.",
        docsUrl: "https://litescrape.com/docs/facebook-page-reviews",
        categories: ["facebook"],
        notes: ["Pass at least one of `page`, `url`."],
    },
    request: { method: "GET", path: "/facebook/page-reviews" },
    input: { schema: { queryParams: zFacebookPageReviewsQuery } },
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
            const hit = ["reviews"].some((key) => {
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
