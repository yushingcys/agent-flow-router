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
 * Seedream 5.0 Lite: 4K images and sets of related images, $0.035 per image
 * (docs.byteplus.com ModelArk/1544106, read 2026-12-25).
 */
export default defineEndpoint({
    meta: {
        displayName: "Seedream 5.0 Lite Image (BytePlus)",
        summary:
            "4K images, and sets of up to 15 related images such as storyboards.",
        description:
            "Generate a set of consistent images in one call - storyboards, " +
            "comic panels, product angles, character sheets - or single " +
            "images up to 4K, with ByteDance Seedream 5.0 Lite. Works from " +
            "a prompt alone or with up to 14 reference images. Set " +
            "sequential_image_generation to auto for a set and say in the " +
            "prompt how many you want. Returns the images in `data[]`.",
        docsUrl: "https://docs.byteplus.com/en/docs/ModelArk/1541523",
        categories: ["image-generation"],
        notes: [
            ...imageNotes,
            "$0.035 per image returned; input images are free. A set holds " +
            "max_images and bills the images that came back.",
            "Reference images plus generated images cannot exceed 15.",
            "In a set, an image that fails carries an error in its data[] " +
            "entry while the others still come back.",
        ],
    },
    endpoint: "/v1/image/seedream-5.0-lite",
    request: { method: "POST", path: "/api/v3/images/generations" },
    input: {
        schema: {
            body: z.object({
                prompt: zPrompt,
                image: zReferences(14).optional(),
                size: zSize(
                    ["2K", "3K", "4K"],
                    "from 2560x1440 to 4096x4096 pixels in area",
                ).optional(),
                sequential_image_generation: z.enum(["auto", "disabled"])
                    .describe(
                        "auto lets the model return a set of related images; " +
                            "disabled returns one.",
                    ).default("disabled"),
                sequential_image_generation_options: z.object({
                    max_images: z.number().int().min(1).max(15).describe(
                        "Most images a set may hold.",
                    ).default(15),
                }).strict().prefault({}),
                output_format: zOutputFormat.describe("Defaults to jpeg.")
                    .optional(),
                watermark: zWatermark.optional(),
            }).strict(),
        },
        toRequest: ({ data, utils }) => ({
            ...data.input,
            body: utils.json.merge(data.input.body ?? {}, {
                model: "seedream-5-0-lite-260128",
            }),
        }),
    },
    timeouts: { requestMs: 300_000, runMs: 310_000 },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "images",
            description: "$0.035 per image",
            consumes: { credit: "default", amount: 0.035 },
        },
        estimate: ({ data }) => {
            const body = data.input.body;
            return {
                counts: {
                    RESULT: body.sequential_image_generation === "auto"
                        ? body.sequential_image_generation_options.max_images
                        : 1,
                },
            };
        },
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: utils.json.optionalNum(
                    data.output,
                    "$.usage.generated_images",
                ) ?? 0,
            },
        }),
    },
});
