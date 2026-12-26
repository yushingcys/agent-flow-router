import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { z } from "zod";
import {
    imageNotes,
    layerNotes,
    zLayerPrompt,
    zLayerSize,
    zLayerSource,
    zOutputFormat,
    zWatermark,
} from "../../schema/image.ts";

/**
 * Seedream 5.0 Pro layer decomposition: one image into a base image and up to
 * 16 transparent layers, $0.0225 per image returned up to 2.61 megapixels and
 * $0.045 above (docs.byteplus.com ModelArk/1544106, read 2026-12-25).
 */
export default defineEndpoint({
    meta: {
        displayName: "Seedream 5.0 Pro Image Layers (BytePlus)",
        summary:
            "Split an image into a base and up to 16 editable transparent layers.",
        description:
            "Separate the elements of a flat image with ByteDance Seedream " +
            "5.0 Pro: a clean base image plus up to 16 transparent PNG " +
            "layers with their names, positions and stacking order. Say in " +
            "the prompt which elements to split out, or let the model pick. " +
            "For more layers or text recognition use Seedream 5.5.",
        docsUrl: "https://docs.byteplus.com/en/docs/ModelArk/1541523",
        categories: ["image-generation"],
        notes: [
            ...imageNotes,
            ...layerNotes,
            "Billed per image returned: $0.0225 up to 1.5K, $0.045 above. The " +
            "hold covers all 17 possible images.",
        ],
    },
    endpoint: "/v1/image/seedream-5.0-pro-layers",
    request: { method: "POST", path: "/api/v3/images/generations" },
    input: {
        schema: {
            body: z.object({
                image: zLayerSource,
                prompt: zLayerPrompt.optional(),
                size: zLayerSize.default("auto"),
                output_format: zOutputFormat.describe(
                    "Format of the base image (default jpeg). Layers are " +
                        "always PNG.",
                ).optional(),
                watermark: zWatermark.optional(),
            }).strict(),
        },
        toRequest: ({ data, utils }) => ({
            ...data.input,
            body: utils.json.merge(data.input.body ?? {}, {
                model: "dola-seedream-5-0-pro-260628",
                layer_decomposition: true,
            }),
        }),
    },
    timeouts: { requestMs: 300_000, runMs: 310_000 },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                image_1_5k: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "images up to 1.5K",
                    description: "$0.0225 per image up to 2.61 megapixels",
                    consumes: { credit: "default", amount: 0.0225 },
                },
                image_2k: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "images up to 2K",
                    description: "$0.045 per image above 2.61 megapixels",
                    consumes: { credit: "default", amount: 0.045 },
                },
            },
        },
        /** One base image and at most 16 layers. */
        estimate: ({ data }) => {
            const size = data.input.body.size;
            return {
                counts: {
                    [
                        size === "1K" || size === "1.5K"
                            ? "image_1_5k"
                            : "image_2k"
                    ]: 17,
                },
            };
        },
        /** Each returned image on the tier of its own `size`; one without a
         *  readable size is on the 2K tier, the vendor's default. */
        evidence: ({ data, utils }) => {
            const list = utils.json.optionalGet(data.output, "$.data");
            const counts = { image_1_5k: 0, image_2k: 0 };
            for (const item of Array.isArray(list) ? list : []) {
                const size = /^(\d+)x(\d+)$/.exec(
                    utils.json.optionalStr(item, "$.size") ?? "",
                );
                const pixels = size === null
                    ? 4_194_304
                    : Number(size[1]) * Number(size[2]);
                counts[pixels <= 2_610_000 ? "image_1_5k" : "image_2k"]++;
            }
            return { counts };
        },
    },
});
