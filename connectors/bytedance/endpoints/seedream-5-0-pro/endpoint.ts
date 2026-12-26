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
 * Seedream 5.0 Pro text-to-image and interactive editing. $0.045 per image up
 * to 2.61 megapixels, $0.09 above, and $0.003 per input image after the
 * first (docs.byteplus.com ModelArk/1544106, read 2026-12-25).
 */
export default defineEndpoint({
    meta: {
        displayName: "Seedream 5.0 Pro Image (BytePlus)",
        summary:
            "Edit marked regions of an image precisely, or generate up to 2K.",
        description:
            "Edit exactly where you point: mark a spot on the image with " +
            "coordinates, a box or an arrow and describe the change, with " +
            "ByteDance Seedream 5.0 Pro. Also generates from a prompt alone " +
            "or from up to 10 reference images, at up to 2K. Returns a " +
            "download URL and the size of the image in `data[]`.",
        docsUrl: "https://docs.byteplus.com/en/docs/ModelArk/1541523",
        categories: ["image-generation"],
        notes: [
            ...imageNotes,
            "Billed per image: $0.045 up to 1.5K, $0.09 above, plus $0.003 per " +
            "input image after the first.",
            "background transparent works only with exactly one reference " +
            "image that already has an alpha channel, and needs " +
            "output_format png.",
        ],
    },
    endpoint: "/v1/image/seedream-5.0-pro",
    request: { method: "POST", path: "/api/v3/images/generations" },
    input: {
        schema: {
            body: z.object({
                prompt: zPrompt,
                image: zReferences(10).optional(),
                size: zSize(
                    ["1K", "1.5K", "2K"],
                    "from 1280x720 to about 2150x2150 pixels in area",
                ).default("2K"),
                background: z.enum(["transparent", "opaque"]).describe(
                    "Defaults to opaque.",
                ).optional(),
                output_format: zOutputFormat.describe("Defaults to jpeg.")
                    .optional(),
                optimize_prompt_options: z.object({
                    mode: z.enum(["standard", "fast"]).describe(
                        "standard (default) for quality, fast for speed.",
                    ),
                }).strict().optional(),
                watermark: zWatermark.optional(),
            }).strict(),
        },
        toRequest: ({ data, utils }) => ({
            ...data.input,
            body: utils.json.merge(data.input.body ?? {}, {
                model: "dola-seedream-5-0-pro-260628",
            }),
        }),
    },
    timeouts: { requestMs: 300_000, runMs: 310_000 },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                extra_input_image: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "input images after the first",
                    description: "$0.003 per input image after the first",
                    consumes: { credit: "default", amount: 0.003 },
                },
                image_1_5k: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "images up to 1.5K",
                    description: "$0.045 per image up to 2.61 megapixels",
                    consumes: { credit: "default", amount: 0.045 },
                },
                image_2k: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "images up to 2K",
                    description: "$0.09 per image above 2.61 megapixels",
                    consumes: { credit: "default", amount: 0.09 },
                },
            },
        },
        estimate: ({ data }) => {
            const { image, size } = data.input.body;
            const exact = /^(\d+)x(\d+)$/.exec(size);
            const small = exact === null
                ? size !== "2K"
                : Number(exact[1]) * Number(exact[2]) <= 2_610_000;
            return {
                counts: {
                    extra_input_image: Array.isArray(image)
                        ? image.length - 1
                        : 0,
                    [small ? "image_1_5k" : "image_2k"]: 1,
                },
            };
        },
        /** Each returned image on the tier of its own `size`; one without a
         *  readable size is on the 2K tier, the vendor's default. */
        evidence: ({ data, utils }) => {
            const list = utils.json.optionalGet(data.output, "$.data");
            const counts = {
                extra_input_image: Math.max(
                    0,
                    (utils.json.optionalNum(
                        data.output,
                        "$.usage.input_images",
                    ) ?? 0) - 1,
                ),
                image_1_5k: 0,
                image_2k: 0,
            };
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
