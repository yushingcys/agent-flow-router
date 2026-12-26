import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zInstagramSuggestedProfilesQuery } from "./schema/inputs.ts";

/** GET /instagram/suggested-profiles - List Suggested Instagram Profiles. */
export default defineEndpoint({
    meta: {
        displayName: "List Suggested Instagram Profiles",
        summary:
            "Find the accounts Instagram suggests alongside a public profile, in Instagram's recommendation order.",
        description:
            "Find the accounts Instagram suggests alongside a public profile, in Instagram's recommendation order. Returns profiles.",
        docsUrl: "https://litescrape.com/docs/instagram-suggested-profiles",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/instagram/suggested-profiles" },
    input: { schema: { queryParams: zInstagramSuggestedProfilesQuery } },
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
            const hit = ["profiles"].some((key) => {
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
