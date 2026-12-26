import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zTiktokFollowingQuery } from "./schema/inputs.ts";

/** GET /tiktok/following - List TikTok Following. */
export default defineEndpoint({
    meta: {
        displayName: "List TikTok Following",
        summary: "Page through the public accounts a TikTok user follows.",
        description:
            "Page through the public accounts a TikTok user follows. Returns users.",
        docsUrl: "https://litescrape.com/docs/tiktok-following",
        categories: ["tiktok"],
        notes: ["Pass at least one of `handle`, `user_id`."],
    },
    request: { method: "GET", path: "/tiktok/following" },
    input: { schema: { queryParams: zTiktokFollowingQuery } },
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
            const hit = ["users"].some((key) => {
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
