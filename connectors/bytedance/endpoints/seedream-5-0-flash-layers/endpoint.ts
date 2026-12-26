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
 * Seedream 5.0 Flash layer decomposition: one image into a base image and up
 * to 16 transparent layers, $0.018 per image returned (docs.byteplus.com
 * ModelArk/1544106, read 2026-12-25).
 */
export default defineEndpoint({
    meta: {
        displayName: "Seedream 5.0 Flash Image Layers (BytePlus)",
        summary: "Split an image into transparent layers at the lowest price.",
        description:
            "Separate the elements of a flat image with ByteDance Seedream " +
            "5.0 Flash: a clean base image plus up to 16 transparent PNG " +
            "layers with their names, positions and stacking order, at one " +
            "flat price per image. Say in the prompt which elements to " +
            "split out, or let the model pick.",
        docsUrl: "https://docs.byteplus.com/en/docs/ModelArk/1541523",
        categories: ["image-generation"],
        notes: [
            ...imageNotes,
            ...layerNotes,
            "$0.018 per image returned. The hold covers all 17 possible images " +
            "($0.306).",
        ],
    },
    endpoint: "/v1/image/seedream-5.0-flash-layers",
    request: { method: "POST", path: "/api/v3/images/generations" },
    input: {
        schema: {
            body: z.object({
                image: zLayerSource,
                prompt: zLayerPrompt.optional(),
                size: zLayerSize.optional(),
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
                model: "dola-seedream-5-0-flash-260915",
                layer_decomposition: true,
            }),
        }),
    },
    timeouts: { requestMs: 300_000, runMs: 310_000 },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "images",
            description: "$0.018 per image returned",
            consumes: { credit: "default", amount: 0.018 },
        },
        /** One base image and at most 16 layers. */
        estimate: () => ({ counts: { RESULT: 17 } }),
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
