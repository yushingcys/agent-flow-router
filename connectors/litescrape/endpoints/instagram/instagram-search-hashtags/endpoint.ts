import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zInstagramSearchHashtagsQuery } from "./schema/inputs.ts";

/** GET /instagram/search-hashtags - Search Instagram Hashtags. */
export default defineEndpoint({
    meta: {
        displayName: "Search Instagram Hashtags",
        summary:
            "Find hashtags containing your query in captions on one public Instagram topic page.",
        description:
            "Find hashtags containing your query in captions on one public Instagram topic page. Results ignore case, spaces and underscores when matching. Each result includes an example post and the number of distinct posts using that hashtag on this page. Counts are local to the page. Returns hashtags.",
        docsUrl: "https://litescrape.com/docs/instagram-search-hashtags",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/instagram/search-hashtags" },
    input: { schema: { queryParams: zInstagramSearchHashtagsQuery } },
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
            const hit = ["hashtags"].some((key) => {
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
