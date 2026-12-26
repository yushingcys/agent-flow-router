import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zFacebookSearchPagesQuery } from "./schema/inputs.ts";

/** GET /facebook/search-pages - Search Facebook Pages. */
export default defineEndpoint({
    meta: {
        displayName: "Search Facebook Pages",
        summary:
            "Search Facebook Ad Library Pages by name, with Page and Instagram IDs, audience counts and verification details.",
        description:
            "Search Facebook Ad Library Pages by name, with Page and Instagram IDs, audience counts and verification details. Returns pages.",
        docsUrl: "https://litescrape.com/docs/facebook-search-pages",
        categories: ["facebook", "ads"],
    },
    request: { method: "GET", path: "/facebook/search-pages" },
    input: { schema: { queryParams: zFacebookSearchPagesQuery } },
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
            const hit = ["pages"].some((key) => {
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
