import { defineEndpoint } from "@shared/core";
import { z } from "zod";
import {
    estimateImage,
    evidenceImage,
    imageModel,
    imageNotes,
    startImage,
    zImageFormat,
    zImagePrompt,
    zRatio,
    zThinking,
} from "../../schema/image.ts";

export default defineEndpoint({
    endpoint: "/v1/image/nano-banana-2-lite",
    meta: {
        displayName: "Nano Banana 2 Lite",
        summary: "Fast, low-cost text-to-image with Nano Banana 2 Lite.",
        description:
            "Google's fastest and cheapest image model, for high volume and " +
            "interactive use: text-to-image at 1K in ten aspect ratios, " +
            "usually within a few seconds.",
        docsUrl: "https://ai.google.dev/gemini-api/docs/image-generation",
        categories: ["image-generation"],
        notes: [
            ...imageNotes,
            "$0.25 per 1M input tokens, $1.50 text and thinking, $30 image: " +
            "about $0.034 per image.",
        ],
    },
    request: { method: "POST", path: "/v1beta/interactions" },
    input: {
        schema: {
            body: z.object({
                model: z.literal("gemini-3.1-flash-lite-image")
                    .default("gemini-3.1-flash-lite-image"),
                input: zImagePrompt,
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
