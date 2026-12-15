import { z } from "zod";

/** POST /v1/extract body schema (docs.supadata.ai/api-reference/v1-openapi.json). */
export const zBody = z.object({
    url: z.string().describe(
        "URL to any supported video media (YouTube, TikTok, Instagram, X/Twitter, Facebook, or direct media file URL).",
    ),
    prompt: z.string().describe(
        "Natural language description of what data to extract from the video. Required if schema is not provided.",
    ).optional(),
    schema: z.record(z.string(), z.any()).describe(
        "JSON Schema defining the structure of data to extract. Required if prompt is not provided.",
    ).optional(),
});
