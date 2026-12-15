import { z } from "zod";

/** GET /v1/transcript query parameters (docs.supadata.ai/api-reference/v1-openapi.json). */
export const zQuery = z.object({
    url: z.string().describe(
        "Video URL from any supported platform (YouTube, TikTok, Twitter, Instagram, Facebook) or a direct media file URL.",
    ),
    lang: z.string().describe(
        "Preferred language code of the transcript (ISO 639-1). Defaults to the first available language if omitted or unavailable.",
    ).optional(),
    text: z.boolean().describe(
        "When true, returns a plain text transcript string instead of timestamped chunks.",
    ).optional(),
    chunkSize: z.number().min(50).max(10000).describe(
        "Maximum characters per transcript chunk (only when text=false).",
    ).optional(),
    mode: z.enum(["native", "auto", "generate"]).describe(
        "Transcript mode: native (existing captions only), generate (always AI), or auto (try native, fall back to AI).",
    ).optional(),
});
