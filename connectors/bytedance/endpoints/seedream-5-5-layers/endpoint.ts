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
 * Seedream 5.5 layer decomposition: one image into a base image and up to 99
 * transparent layers, billed per image returned at its own size tier plus
 * $0.008 for the source (docs.byteplus.com ModelArk/1544106, read
 * 2026-12-25).
 */
export default defineEndpoint({
    meta: {
        displayName: "Seedream 5.5 Image Layers (BytePlus)",
        summary:
            "Split an image into editable transparent layers, with text recognized.",
        description:
            "Turn a flat image into a stack you can edit: ByteDance Seedream " +
            "5.5 returns a clean base image and up to 99 transparent PNG " +
            "layers with their names, positions and stacking order. Turn on " +
            "text_recognition to also get each text layer's words, fonts, " +
            "sizes and colors. Say in the prompt which elements to split " +
            "out, or let the model pick.",
        docsUrl: "https://docs.byteplus.com/en/docs/ModelArk/1541523",
        categories: ["image-generation"],
        notes: [
            ...imageNotes,
            ...layerNotes,
            "Billed per image returned: $0.02 up to 1.5K, $0.035 up to 2K, " +
            "plus $0.008 for the source. The hold is max_images at the size " +
            "tier ($1.06 at the defaults), so lower max_images to hold less.",
        ],
    },
    endpoint: "/v1/image/seedream-5.5-layers",
    request: { method: "POST", path: "/api/v3/images/generations" },
    input: {
        schema: {
            body: z.object({
                image: zLayerSource,
                prompt: zLayerPrompt.optional(),
                size: zLayerSize.default("auto"),
                layer_decomposition_options: z.object({
                    max_images: z.number().int().min(2).max(100).describe(
                        "Most images to return, the base included. More " +
                            "allows a finer split.",
                    ).default(30),
                    text_recognition: z.boolean().describe(
                        "Return the text, fonts and styles of regular text " +
                            "layers in data[].text_recognition.",
                    ).optional(),
                }).strict().prefault({}),
                output_format: zOutputFormat.describe(
                    "Format of the base image (default png). Layers are " +
                        "always PNG.",
                ).optional(),
                watermark: zWatermark.optional(),
            }).strict(),
        },
        toRequest: ({ data, utils }) => ({
            ...data.input,
            body: utils.json.merge(data.input.body ?? {}, {
                model: "dola-seedream-5-5-261028",
                layer_decomposition: true,
            }),
        }),
    },
    timeouts: { requestMs: 300_000, runMs: 310_000 },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                input_image: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "input images",
                    description: "$0.008 per input image",
                    consumes: { credit: "default", amount: 0.008 },
                },
                image_1_5k: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "images up to 1.5K",
                    description: "$0.02 per image up to 2.6 megapixels",
                    consumes: { credit: "default", amount: 0.02 },
                },
                image_2k: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "images up to 2K",
                    description: "$0.035 per image up to 4.6 megapixels",
                    consumes: { credit: "default", amount: 0.035 },
                },
                image_4k: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "images up to 4K",
                    description: "$0.079 per image up to 8.3 megapixels",
                    consumes: { credit: "default", amount: 0.079 },
                },
            },
        },
        /** Layers come out at or below the size tier; auto tops out at 2K. */
        estimate: ({ data }) => {
            const { size, layer_decomposition_options: options } =
                data.input.body;
            return {
                counts: {
                    input_image: 1,
                    [
                        size === "1K" || size === "1.5K"
                            ? "image_1_5k"
                            : "image_2k"
                    ]: options.max_images,
                },
            };
        },
        /** Each returned image on the tier of its own `size`; one without a
         *  readable size is on the 2K tier, the vendor's default. */
        evidence: ({ data, utils }) => {
            const list = utils.json.optionalGet(data.output, "$.data");
            const counts = {
                input_image: utils.json.optionalNum(
                    data.output,
                    "$.usage.input_images",
                ) ?? 0,
                image_1_5k: 0,
                image_2k: 0,
                image_4k: 0,
            };
            for (const item of Array.isArray(list) ? list : []) {
                const size = /^(\d+)x(\d+)$/.exec(
                    utils.json.optionalStr(item, "$.size") ?? "",
                );
                const pixels = size === null
                    ? 4_194_304
                    : Number(size[1]) * Number(size[2]);
                // P <= 1536² x 1.05² / 2048² x 1.05² / 2880², the card's tiers
                const tier = pixels <= 2_601_123.84
                    ? "image_1_5k"
                    : pixels <= 4_624_220.16
                    ? "image_2k"
                    : "image_4k";
                counts[tier]++;
            }
            return { counts };
        },
    },
});
