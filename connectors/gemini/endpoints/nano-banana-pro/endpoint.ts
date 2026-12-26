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
    zRatio,
    zSearchTool,
} from "../../schema/image.ts";

export default defineEndpoint({
    endpoint: "/v1/image/nano-banana-pro",
    meta: {
        displayName: "Nano Banana Pro",
        summary:
            "Premium text-to-image for complex briefs and accurate text, Nano Banana Pro.",
        description:
            "Text-to-image with Nano Banana Pro, Google's premium image model: " +
            "it reasons through complex briefs, renders long text accurately " +
            "and can check facts with Google Search. For infographics, " +
            "mockups, posters and brand work at 1K to 4K.",
        docsUrl: "https://ai.google.dev/gemini-api/docs/image-generation",
        categories: ["image-generation"],
        notes: [
            ...imageNotes,
            "$2 per 1M input tokens, $12 text and thinking, $120 image: about " +
            "$0.134 per 1K or 2K image and $0.24 at 4K.",
        ],
    },
    request: { method: "POST", path: "/v1beta/interactions" },
    input: {
        schema: {
            body: z.object({
                model: z.literal("gemini-3-pro-image")
                    .default("gemini-3-pro-image"),
                input: zImagePrompt,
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
