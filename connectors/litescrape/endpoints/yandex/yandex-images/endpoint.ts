import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zYandexImagesQuery } from "./schema/inputs.ts";

/** GET /yandex/images - Search Yandex Images. */
export default defineEndpoint({
    meta: {
        displayName: "Search Yandex Images",
        summary: "Search Yandex Images, including reverse image search.",
        description:
            "Search Yandex Images, including reverse image search. Returns images_results, image_results, similar_images, and organic_results.",
        docsUrl: "https://litescrape.com/docs/yandex-images",
        categories: ["image-search"],
        notes: [
            "Pass at least one of `text`, `url`. `width` and `height` travel together; `crop` and `crop_id` are alternatives.",
        ],
    },
    request: { method: "GET", path: "/yandex/images" },
    input: { schema: { queryParams: zYandexImagesQuery } },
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
            const hit = [
                "images_results",
                "image_results",
                "similar_images",
                "organic_results",
            ].some((key) => {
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
