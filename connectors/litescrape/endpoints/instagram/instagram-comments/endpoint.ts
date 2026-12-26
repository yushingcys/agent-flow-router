import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zInstagramCommentsQuery } from "./schema/inputs.ts";

/** GET /instagram/comments - List Instagram Comments. */
export default defineEndpoint({
    meta: {
        displayName: "List Instagram Comments",
        summary:
            "List comments on a public Instagram post or Reel and request the next page when available.",
        description:
            "List comments on a public Instagram post or Reel and request the next page when available. Returns comments.",
        docsUrl: "https://litescrape.com/docs/instagram-comments",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/instagram/comments" },
    input: { schema: { queryParams: zInstagramCommentsQuery } },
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
