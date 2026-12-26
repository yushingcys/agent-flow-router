import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zTiktokLiveQuery } from "./schema/inputs.ts";

/** GET /tiktok/live - Get TikTok Live Room. */
export default defineEndpoint({
    meta: {
        displayName: "Get TikTok Live Room",
        summary: "Get a TikTok live room's status and metrics.",
        description:
            "Get a TikTok live room's status and metrics. Returns room.",
        docsUrl: "https://litescrape.com/docs/tiktok-live",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/tiktok/live" },
    input: { schema: { queryParams: zTiktokLiveQuery } },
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
            const hit = ["room"].some((key) => {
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
