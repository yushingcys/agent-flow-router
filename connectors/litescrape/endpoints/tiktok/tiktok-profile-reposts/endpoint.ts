import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zTiktokProfileRepostsQuery } from "./schema/inputs.ts";

/** GET /tiktok/profile-reposts - List TikTok Profile Reposts. */
export default defineEndpoint({
    meta: {
        displayName: "List TikTok Profile Reposts",
        summary:
            "List the first visible videos and photos in a public TikTok profile's Reposts tab.",
        description:
            "List the first visible videos and photos in a public TikTok profile's Reposts tab. Includes original creators, post links, available captions and displayed views. Returns reposts.",
        docsUrl: "https://litescrape.com/docs/tiktok-profile-reposts",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/tiktok/profile-reposts" },
    input: { schema: { queryParams: zTiktokProfileRepostsQuery } },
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
            const hit = ["reposts"].some((key) => {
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
