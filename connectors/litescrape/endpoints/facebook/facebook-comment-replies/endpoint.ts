import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zFacebookCommentRepliesQuery } from "./schema/inputs.ts";

/** GET /facebook/comment-replies - List Facebook Comment Replies. */
export default defineEndpoint({
    meta: {
        displayName: "List Facebook Comment Replies",
        summary: "List replies to a Facebook comment.",
        description: "List replies to a Facebook comment. Returns replies.",
        docsUrl: "https://litescrape.com/docs/facebook-comment-replies",
        categories: ["facebook"],
    },
    request: { method: "GET", path: "/facebook/comment-replies" },
    input: { schema: { queryParams: zFacebookCommentRepliesQuery } },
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
            const hit = ["replies"].some((key) => {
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
