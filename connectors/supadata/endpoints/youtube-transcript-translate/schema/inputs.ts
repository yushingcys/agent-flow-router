import { z } from "zod";

/** GET /v1/youtube/transcript/translate query parameters. */
export const zQuery = z.object({
    url: z.string().describe("YouTube video URL.").optional(),
    videoId: z.string().describe("YouTube video ID (alternative to url).")
        .optional(),
    lang: z.string().describe(
        "Target ISO 639-1 language code for translation (e.g. en, es, zh).",
    ),
    text: z.boolean().describe(
        "When true, returns a plain text transcript string.",
    ).optional(),
    chunkSize: z.number().min(50).max(10000).describe(
        "Maximum characters per transcript chunk (only when text=false).",
    ).optional(),
});
