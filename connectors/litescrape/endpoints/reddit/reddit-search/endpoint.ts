import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zRedditSearchQuery } from "./schema/inputs.ts";

/** GET /reddit/search - Search Reddit Posts. */
export default defineEndpoint({
    meta: {
        displayName: "Search Reddit Posts",
        summary:
            "Search public Reddit posts by keywords, sort order, and time range.",
        description:
            "Search public Reddit posts by keywords, sort order, and time range. Returns posts and comments.",
        docsUrl: "https://litescrape.com/docs/reddit-search",
        categories: ["reddit"],
    },
    request: { method: "GET", path: "/reddit/search" },
    input: { schema: { queryParams: zRedditSearchQuery } },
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
            const hit = ["posts", "comments"].some((key) => {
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
