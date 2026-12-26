import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { z } from "zod";
import {
    imageNotes,
    zOutputFormat,
    zPrompt,
    zReferences,
    zSize,
    zWatermark,
} from "../../schema/image.ts";

/**
 * Seedream 5.5 text-to-image and image editing. $0.008 per input image plus
 * $0.02, $0.035 or $0.079 per output image by its pixel count
 * (docs.byteplus.com ModelArk/1544106, read 2026-12-25).
 */
export default defineEndpoint({
    meta: {
        displayName: "Seedream 5.5 Image (BytePlus)",
        summary:
            "Generate and edit images with crisp text and transparent backgrounds, up to 4K.",
        description:
            "Create an image from a prompt, or edit and combine up to 10 " +
            "reference images, with ByteDance Seedream 5.5. It renders " +
            "crisp text, takes prompts in 16 languages, draws native " +
            "transparent (RGBA) images from text or references, and goes up " +
            "to 3840x2160. " +
            "Returns a download URL and the size of the image in `data[]`.",
        docsUrl: "https://docs.byteplus.com/en/docs/ModelArk/1541523",
        categories: ["image-generation"],
        notes: [
            ...imageNotes,
            "Billed per image: $0.02 up to 1.5K, $0.035 up to 2K, $0.079 " +
            "above, plus $0.008 per input image.",
            "background transparent needs output_format png.",
        ],
    },
    endpoint: "/v1/image/seedream-5.5",
    request: { method: "POST", path: "/api/v3/images/generations" },
    input: {
        schema: {
            body: z.object({
                prompt: zPrompt,
                image: zReferences(10).optional(),
                size: zSize(
                    ["1K", "1.5K", "2K"],
                    "from 1280x720 to 2880x2880 pixels in area",
                ).default("2K"),
                background: z.enum(["auto", "transparent", "opaque"]).describe(
                    "transparent returns an RGBA image, with or without " +
                        "reference images. Defaults to auto.",
                ).optional(),
                output_format: zOutputFormat.describe("Defaults to png.")
                    .optional(),
                watermark: zWatermark.optional(),
            }).strict(),
        },
        toRequest: ({ data, utils }) => ({
            ...data.input,
            body: utils.json.merge(data.input.body ?? {}, {
                model: "dola-seedream-5-5-261028",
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
        estimate: ({ data }) => {
            const { image, size } = data.input.body;
            const exact = /^(\d+)x(\d+)$/.exec(size);
            const pixels = exact === null
                ? (size === "2K" ? 4_194_304 : 2_359_296)
                : Number(exact[1]) * Number(exact[2]);
            // P <= 1536² x 1.05² / 2048² x 1.05² / 2880², the card's tiers
            const tier = pixels <= 2_601_123.84
                ? "image_1_5k"
                : pixels <= 4_624_220.16
                ? "image_2k"
                : "image_4k";
            return {
                counts: {
                    input_image: Array.isArray(image)
                        ? image.length
                        : image === undefined
                        ? 0
                        : 1,
                    [tier]: 1,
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
