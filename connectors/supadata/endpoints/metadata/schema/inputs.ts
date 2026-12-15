import { z } from "zod";

/** GET /v1/metadata query parameters (docs.supadata.ai/api-reference/v1-openapi.json). */
export const zQuery = z.object({
    url: z.string().describe(
        "Media URL from YouTube, TikTok, Instagram, X (Twitter), or Facebook.",
    ),
});
