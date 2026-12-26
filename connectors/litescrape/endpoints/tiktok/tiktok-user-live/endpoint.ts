import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zTiktokUserLiveQuery } from "./schema/inputs.ts";

/** GET /tiktok/user-live - Get TikTok User Live Status. */
export default defineEndpoint({
    meta: {
        displayName: "Get TikTok User Live Status",
        summary: "Get a TikTok user's live status and room metadata.",
        description:
            "Get a TikTok user's live status and room metadata. Returns is_live, user, and room.",
        docsUrl: "https://litescrape.com/docs/tiktok-user-live",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/tiktok/user-live" },
    input: { schema: { queryParams: zTiktokUserLiveQuery } },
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
            const hit = ["is_live"].some((key) => {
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
