import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zTiktokCollectionVideosQuery } from "./schema/inputs.ts";

/** GET /tiktok/collection-videos - List TikTok Collection Videos. */
export default defineEndpoint({
    meta: {
        displayName: "List TikTok Collection Videos",
        summary: "Page through posts saved in a public TikTok collection.",
        description:
            "Page through posts saved in a public TikTok collection. Returns items.",
        docsUrl: "https://litescrape.com/docs/tiktok-collection-videos",
        categories: ["tiktok"],
        notes: ["Pass at least one of `url`, `collection_id`."],
    },
    request: { method: "GET", path: "/tiktok/collection-videos" },
    input: { schema: { queryParams: zTiktokCollectionVideosQuery } },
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
            const hit = ["items"].some((key) => {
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
