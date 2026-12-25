import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zTiktokCommentsQuery } from "./schema/inputs.ts";

/** GET /tiktok/comments - List TikTok Comments. */
export default defineEndpoint({
    meta: {
        displayName: "List TikTok Comments",
        summary: "Page through public comments on a TikTok post.",
        description:
            "Page through public comments on a TikTok post. Returns comments.",
        docsUrl: "https://litescrape.com/docs/tiktok-comments",
        categories: ["tiktok"],
        notes: ["Pass at least one of `url`, `video_id`."],
    },
    request: { method: "GET", path: "/tiktok/comments" },
    input: { schema: { queryParams: zTiktokCommentsQuery } },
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
            const hit = ["comments"].some((key) => {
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
