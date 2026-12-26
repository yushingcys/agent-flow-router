import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zTiktokUserShowcaseQuery } from "./schema/inputs.ts";

/** GET /tiktok/user-showcase - List TikTok Showcase Products. */
export default defineEndpoint({
    meta: {
        displayName: "List TikTok Showcase Products",
        summary: "List products in a TikTok creator's shop showcase.",
        description:
            "List products in a TikTok creator's shop showcase. Returns products.",
        docsUrl: "https://litescrape.com/docs/tiktok-user-showcase",
        categories: ["tiktok-shop"],
    },
    request: { method: "GET", path: "/tiktok/user-showcase" },
    input: { schema: { queryParams: zTiktokUserShowcaseQuery } },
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
            const hit = ["products"].some((key) => {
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
