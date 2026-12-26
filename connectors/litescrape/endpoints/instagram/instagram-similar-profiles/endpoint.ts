import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zInstagramSimilarProfilesQuery } from "./schema/inputs.ts";

/** GET /instagram/similar-profiles - Find Similar Instagram Profiles. */
export default defineEndpoint({
    meta: {
        displayName: "Find Similar Instagram Profiles",
        summary:
            "Find public accounts that use the same hashtags as a creator.",
        description:
            "Find public accounts that use the same hashtags as a creator. Based on up to 12 of the creator's recent public posts, with links to the posts behind each match. Instagram does not supply this ranking. Returns profiles.",
        docsUrl: "https://litescrape.com/docs/instagram-similar-profiles",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/instagram/similar-profiles" },
    input: { schema: { queryParams: zInstagramSimilarProfilesQuery } },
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
