import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zGoogleNewsQuery } from "./schema/inputs.ts";

/** GET /google/news - Search Google News. */
export default defineEndpoint({
    meta: {
        displayName: "Search Google News",
        summary: "Find recent news articles by topic, language, and country.",
        description:
            "Find recent news articles by topic, language, and country. Returns articles.",
        docsUrl: "https://litescrape.com/docs/google-news",
        categories: ["news-search"],
    },
    request: { method: "GET", path: "/google/news" },
    input: { schema: { queryParams: zGoogleNewsQuery } },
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
            const hit = ["articles"].some((key) => {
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
