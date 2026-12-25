import { defineEndpoint } from "@shared/core";
import { z } from "zod";
import {
    estimateImage,
    evidenceImage,
    imageModel,
    imageNotes,
    startImage,
    zImageFormat,
    zImageText,
    zPreviousImage,
    zRatio,
    zThinking,
} from "../../schema/image.ts";
import { zImage, zVideo } from "../../schema/omni.ts";

export default defineEndpoint({
    endpoint: "/v1/image/nano-banana-2-lite-edit",
    meta: {
        displayName: "Nano Banana 2 Lite Edit",
        summary: "Fast, low-cost image edits with Nano Banana 2 Lite.",
        description:
            "Quick, low-cost edits with Google's fastest image model: recolor, " +
            "swap a background, turn a photo into a sticker, or draw from a " +
            "short video. 1K output. For several references or long edit " +
            "chains use Nano Banana 2.1.",
        docsUrl: "https://ai.google.dev/gemini-api/docs/image-generation",
        categories: ["image-generation"],
        notes: [
            ...imageNotes,
            "$0.25 per 1M input tokens, $1.50 text and thinking, $30 image: " +
            "about $0.034 per image.",
            "Send at least one image or previous_interaction_id, plus one " +
            "text block. Up to 14 images and short videos, each with " +
            "exactly one of uri or data.",
            "The hold covers the model's whole input limit, since media tokens " +
            "are unknown up front; the bill is what Google counted.",
        ],
    },
    request: { method: "POST", path: "/v1beta/interactions" },
    input: {
        schema: {
            body: z.object({
                model: z.literal("gemini-3.1-flash-lite-image")
                    .default("gemini-3.1-flash-lite-image"),
                input: z.array(z.union([zImageText, zImage, zVideo])).min(1)
                    .describe(
                        "Content blocks: the reference media and one text " +
                            "instruction.",
                    ),
                previous_interaction_id: zPreviousImage.optional(),
                response_format: zImageFormat(zRatio, ["1K"]),
                generation_config: zThinking(["minimal", "high"], "minimal")
                    .optional(),
            }).strict(),
        },
    },
    // Google asks for 300 s on large images at high thinking
    timeouts: { requestMs: 330_000, runMs: 340_000 },
    lifecycle: { start: startImage },
    usage: {
        model: imageModel({ input: 0.25, text: 1.5, image: 30 }),
        estimate: estimateImage,
        evidence: evidenceImage,
    },
});
