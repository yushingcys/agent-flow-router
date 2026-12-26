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
 * Seedream 5.0 Flash text-to-image and image editing: $0.018 per image at any
 * size, inputs free (docs.byteplus.com ModelArk/1544106, read 2026-12-25).
 */
export default defineEndpoint({
    meta: {
        displayName: "Seedream 5.0 Flash Image (BytePlus)",
        summary: "Fast, low-cost image generation and editing, up to 2K.",
        description:
            "Generate or edit images fast and cheaply with ByteDance Seedream " +
            "5.0 Flash: text-to-image, edits of one image, or a new image " +
            "from up to 10 references, at up to 2K for one flat price. " +
            "Returns a download URL and the size of the image in `data[]`.",
        docsUrl: "https://docs.byteplus.com/en/docs/ModelArk/1541523",
        categories: ["image-generation"],
        notes: [
            ...imageNotes,
            "$0.018 per image at every size; input images are free.",
            "background transparent works only with exactly one reference " +
            "image that already has an alpha channel, and needs " +
            "output_format png.",
        ],
    },
    endpoint: "/v1/image/seedream-5.0-flash",
    request: { method: "POST", path: "/api/v3/images/generations" },
    input: {
        schema: {
            body: z.object({
                prompt: zPrompt,
                image: zReferences(10).optional(),
                size: zSize(
                    ["1K", "1.5K", "2K"],
                    "from 1280x720 to about 2150x2150 pixels in area",
                ).optional(),
                background: z.enum(["transparent", "opaque"]).describe(
                    "Defaults to opaque.",
                ).optional(),
                output_format: zOutputFormat.describe("Defaults to jpeg.")
                    .optional(),
                watermark: zWatermark.optional(),
            }).strict(),
        },
        toRequest: ({ data, utils }) => ({
            ...data.input,
            body: utils.json.merge(data.input.body ?? {}, {
                model: "dola-seedream-5-0-flash-260915",
            }),
        }),
    },
    timeouts: { requestMs: 300_000, runMs: 310_000 },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "images",
            description: "$0.018 per image",
            consumes: { credit: "default", amount: 0.018 },
        },
        estimate: () => ({ counts: { RESULT: 1 } }),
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
