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
    zRatio,
    zSearchTool,
} from "../../schema/image.ts";
import { zImage } from "../../schema/omni.ts";

export default defineEndpoint({
    endpoint: "/v1/image/nano-banana-pro-edit",
    meta: {
        displayName: "Nano Banana Pro Edit",
        summary: "Premium image editing and composition, Nano Banana Pro.",
        description:
            "Precise edits and compositions with Google's premium image model: " +
            "up to 14 reference images (5 characters, 6 objects, 3 styles), " +
            "accurate text and complex instructions, at 1K to 4K. Keep " +
            "refining a result with previous_interaction_id.",
        docsUrl: "https://ai.google.dev/gemini-api/docs/image-generation",
        categories: ["image-generation"],
        notes: [
            ...imageNotes,
            "$2 per 1M input tokens, $12 text and thinking, $120 image: about " +
            "$0.134 per 1K or 2K image and $0.24 at 4K.",
            "Send at least one image or previous_interaction_id, plus one " +
            "text block. Up to 14 images; video is not supported, each with " +
            "exactly one of uri or data.",
            "The hold covers the model's whole input limit, since media tokens " +
            "are unknown up front; the bill is what Google counted.",
        ],
    },
    request: { method: "POST", path: "/v1beta/interactions" },
    input: {
        schema: {
            body: z.object({
                model: z.literal("gemini-3-pro-image")
                    .default("gemini-3-pro-image"),
                input: z.array(z.union([zImageText, zImage])).min(1)
                    .describe(
                        "Content blocks: the reference media and one text " +
                            "instruction.",
                    ),
                previous_interaction_id: zPreviousImage.optional(),
                response_format: zImageFormat(zRatio, ["1K", "2K", "4K"]),
                tools: zSearchTool(["web_search"]).optional(),
            }).strict(),
        },
    },
    // Google asks for 300 s on large images at high thinking
    timeouts: { requestMs: 330_000, runMs: 340_000 },
    lifecycle: { start: startImage },
    usage: {
        model: groundedModel({ input: 2, text: 12, image: 120 }),
        estimate: estimateImage,
        evidence: evidenceImage,
    },
});
