import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zFacebookHashtagPostsQuery } from "./schema/inputs.ts";

/** GET /facebook/hashtag-posts - List Facebook Hashtag Posts. */
export default defineEndpoint({
    meta: {
        displayName: "List Facebook Hashtag Posts",
        summary: "Get public Facebook posts for a hashtag.",
        description: "Get public Facebook posts for a hashtag. Returns posts.",
        docsUrl: "https://litescrape.com/docs/facebook-hashtag-posts",
        categories: ["facebook"],
    },
    request: { method: "GET", path: "/facebook/hashtag-posts" },
    input: { schema: { queryParams: zFacebookHashtagPostsQuery } },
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
