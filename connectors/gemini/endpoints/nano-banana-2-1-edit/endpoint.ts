import { defineEndpoint } from "@shared/core";
import { z } from "zod";
import {
    estimateImage,
    evidenceImage,
    groundedModel,
    imageNotes,
    startImage,
    zImageFormat,
    zImageText,
    zPreviousImage,
    zSearchTool,
    zThinking,
    zWideRatio,
} from "../../schema/image.ts";
import { zImage, zVideo } from "../../schema/omni.ts";

export default defineEndpoint({
    endpoint: "/v1/image/nano-banana-2.1-edit",
    meta: {
        displayName: "Nano Banana 2.1 Edit",
        summary:
            "Edit images and combine up to 14 references, Nano Banana 2.1.",
        description:
            "Edit a photo in plain words, or combine up to 14 reference images " +
            "(characters, products, styles) and short videos into a new one, " +
            "with Nano Banana 2.1. 1K to 4K, with optional grounding in live " +
            "web and image search. Keep refining a result with " +
            "previous_interaction_id.",
        docsUrl: "https://ai.google.dev/gemini-api/docs/image-generation",
        categories: ["image-generation"],
        notes: [
            ...imageNotes,
            "$1.50 per 1M input tokens, $7.50 text and thinking, $30 image: " +
            "about $0.034 per 1K image, $0.050 at 2K and up to $0.113 at 4K.",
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
                model: z.literal("gemini-nano-banana-2.1")
                    .default("gemini-nano-banana-2.1"),
                input: z.array(z.union([zImageText, zImage, zVideo])).min(1)
                    .describe(
                        "Content blocks: the reference media and one text " +
                            "instruction.",
                    ),
                previous_interaction_id: zPreviousImage.optional(),
                response_format: zImageFormat(zWideRatio, ["1K", "2K", "4K"]),
                generation_config: zThinking(
                    ["minimal", "medium", "high"],
                    "medium",
                ).optional(),
                tools: zSearchTool(["web_search", "image_search"]).optional(),
            }).strict(),
        },
    },
    // Google asks for 300 s on large images at high thinking
    timeouts: { requestMs: 330_000, runMs: 340_000 },
    lifecycle: { start: startImage },
    usage: {
        model: groundedModel({ input: 1.5, text: 7.5, image: 30 }),
        estimate: estimateImage,
        evidence: evidenceImage,
    },
});
