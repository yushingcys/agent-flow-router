import { defineEndpoint } from "@shared/core";
import { z } from "zod";
import {
    estimateImage,
    evidenceImage,
    groundedModel,
    imageNotes,
    startImage,
    zImageFormat,
    zImagePrompt,
    zSearchTool,
    zThinking,
    zWideRatio,
} from "../../schema/image.ts";

export default defineEndpoint({
    endpoint: "/v1/image/nano-banana-2.1",
    meta: {
        displayName: "Nano Banana 2.1",
        summary:
            "Text-to-image with legible text at 1K to 4K, Nano Banana 2.1.",
        description:
            "Text-to-image with Nano Banana 2.1, Google's everyday image " +
            "model: legible text, consistent characters, 1K to 4K, 14 " +
            "aspect ratios including panoramas, and optional grounding in " +
            "live web and image search.",
        docsUrl: "https://ai.google.dev/gemini-api/docs/image-generation",
        categories: ["image-generation"],
        notes: [
            ...imageNotes,
            "$1.50 per 1M input tokens, $7.50 text and thinking, $30 image: " +
            "about $0.034 per 1K image, $0.050 at 2K and up to $0.113 at 4K.",
        ],
    },
    request: { method: "POST", path: "/v1beta/interactions" },
    input: {
        schema: {
            body: z.object({
                model: z.literal("gemini-nano-banana-2.1")
                    .default("gemini-nano-banana-2.1"),
                input: zImagePrompt,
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
