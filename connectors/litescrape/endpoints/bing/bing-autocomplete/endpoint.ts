import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBingAutocompleteQuery } from "./schema/inputs.ts";

/** GET /bing/autocomplete - Suggest Bing Searches. */
export default defineEndpoint({
    meta: {
        displayName: "Suggest Bing Searches",
        summary: "Get Bing search suggestions for a partial query.",
        description:
            "Get Bing search suggestions for a partial query. Returns suggestions.",
        docsUrl: "https://litescrape.com/docs/bing-autocomplete",
        categories: ["web-search", "seo"],
        notes: ["Pass at most one of `mkt` or `cc`."],
    },
    request: { method: "GET", path: "/bing/autocomplete" },
    input: { schema: { queryParams: zBingAutocompleteQuery } },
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
            const hit = ["suggestions"].some((key) => {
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
