import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zTiktokSimilarProfilesQuery } from "./schema/inputs.ts";

/** GET /tiktok/similar-profiles - Find Similar TikTok Profiles. */
export default defineEndpoint({
    meta: {
        displayName: "Find Similar TikTok Profiles",
        summary:
            "Find creators who repeatedly use the same hashtags as a public TikTok account.",
        description:
            "Find creators who repeatedly use the same hashtags as a public TikTok account. Litescrape ranks matches by the number of shared hashtags and links the supporting posts. TikTok does not supply this ranking. Returns profiles.",
        docsUrl: "https://litescrape.com/docs/tiktok-similar-profiles",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/tiktok/similar-profiles" },
    input: { schema: { queryParams: zTiktokSimilarProfilesQuery } },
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
