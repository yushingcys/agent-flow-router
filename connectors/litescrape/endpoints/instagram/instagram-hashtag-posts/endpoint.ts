import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zInstagramHashtagPostsQuery } from "./schema/inputs.ts";

/** GET /instagram/hashtag-posts - List Instagram Hashtag Posts. */
export default defineEndpoint({
    meta: {
        displayName: "List Instagram Hashtag Posts",
        summary:
            "Find posts whose captions contain an exact hashtag on one public Instagram topic page.",
        description:
            "Find posts whose captions contain an exact hashtag on one public Instagram topic page. Check each post for its publication time and visible engagement. Sort this page by likes or publication time. Results do not cover every post on Instagram. Returns posts.",
        docsUrl: "https://litescrape.com/docs/instagram-hashtag-posts",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/instagram/hashtag-posts" },
    input: { schema: { queryParams: zInstagramHashtagPostsQuery } },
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
            const hit = ["posts"].some((key) => {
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
