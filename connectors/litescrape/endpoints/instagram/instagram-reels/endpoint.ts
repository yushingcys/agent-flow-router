import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zInstagramReelsQuery } from "./schema/inputs.ts";

/** GET /instagram/reels - List Instagram Profile Reels. */
export default defineEndpoint({
    meta: {
        displayName: "List Instagram Profile Reels",
        summary: "Read a profile's public Reels by handle or ID in tab order.",
        description:
            "Read a profile's public Reels by handle or ID in tab order. Batch consecutive pages and see sound credits, tagged accounts, locations and explicitly published Instagram and Facebook counts. Returns reels and items.",
        docsUrl: "https://litescrape.com/docs/instagram-reels",
        categories: ["instagram"],
        notes: ["Pass at least one of `handle`, `user_id`."],
    },
    request: { method: "GET", path: "/instagram/reels" },
    input: { schema: { queryParams: zInstagramReelsQuery } },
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
            const hit = ["reels", "items"].some((key) => {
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
