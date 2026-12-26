import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zTiktokProfileQuery } from "./schema/inputs.ts";

/** GET /tiktok/profile - Get TikTok Profile. */
export default defineEndpoint({
    meta: {
        displayName: "Get TikTok Profile",
        summary:
            "Get public TikTok profile fields and statistics by handle or numeric user ID.",
        description:
            "Get public TikTok profile fields and statistics by handle or numeric user ID. Returns user and stats.",
        docsUrl: "https://litescrape.com/docs/tiktok-profile",
        categories: ["tiktok"],
        notes: ["Pass at least one of `handle`, `user_id`."],
    },
    request: { method: "GET", path: "/tiktok/profile" },
    input: { schema: { queryParams: zTiktokProfileQuery } },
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
            const hit = ["user"].some((key) => {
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
