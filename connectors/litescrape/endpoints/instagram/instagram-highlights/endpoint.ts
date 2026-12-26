import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zInstagramHighlightsQuery } from "./schema/inputs.ts";

/** GET /instagram/highlights - List Instagram Highlights. */
export default defineEndpoint({
    meta: {
        displayName: "List Instagram Highlights",
        summary: "List the highlights on an Instagram profile.",
        description:
            "List the highlights on an Instagram profile. Returns highlights.",
        docsUrl: "https://litescrape.com/docs/instagram-highlights",
        categories: ["instagram"],
        notes: ["Pass at least one of `handle`, `user_id`."],
    },
    request: { method: "GET", path: "/instagram/highlights" },
    input: { schema: { queryParams: zInstagramHighlightsQuery } },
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
            const hit = ["highlights"].some((key) => {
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
