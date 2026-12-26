import { defineProvider, presets } from "@shared/core";

/**
 * Google Gemini API (ai.google.dev/gemini-api) - Gemini Omni Flash video
 * and Nano Banana images, generation and editing, at
 * `https://generativelanguage.googleapis.com`, auth `x-goog-api-key`.
 *
 * Both run on the Interactions API (`POST /v1beta/interactions`). Nano
 * Banana answers in the create call itself, with the image base64 inline
 * (`schema/image.ts`). Omni takes up to minutes, so its endpoints create a
 * background interaction (`background: true`) and poll
 * `GET /v1beta/interactions/{id}` (`schema/omni.ts`). Each video path pins one Omni task mode
 * (`generation_config.video_config.task`).
 *
 * The finished video is delivered by uri by default: it lives in the
 * Gemini Files API, whose download needs the API key, so the result
 * carries the file id and `gemini#v1beta/files/{file}/download` fetches
 * it (the firecrawl pass-through route). `delivery: "inline"` returns the
 * MP4 base64 in the result instead.
 *
 * BILLING in US dollars per token, settled on the interaction's `usage`
 * (see `tokenModel` in schema/omni.ts and `imageModel` in schema/image.ts).
 */
export default defineProvider({
    name: "gemini",
    meta: {
        displayName: "Google Gemini",
        summary:
            "Gemini Omni Flash video and Nano Banana images: generation, references and editing.",
        description: "Google's Gemini Omni Flash video model on the Gemini " +
            "API: text-to-video and image-to-video (including first-to-" +
            "last-frame interpolation) with native audio, reference-guided " +
            "generation from up to six images and short clips, and " +
            "natural-language editing and extension of existing videos, " +
            "either an uploaded clip or a previous interaction. 3-10 s " +
            "clips at 24 fps, 360p to 4k, 16:9 or 9:16. Also the Nano " +
            "Banana image models (2.1, Pro and 2 Lite): text-to-image and " +
            "editing with up to 14 reference images, legible text, and " +
            "Google Search grounding, at 1K to 4K.",
        homepageUrl: "https://ai.google.dev",
        docsUrl: "https://ai.google.dev/gemini-api/docs/omni",
        categories: ["video-generation", "image-generation"],
        notes: [
            "Billed per token on the usage Google reports, at the rates " +
            "each endpoint states. The pre-run hold is an estimate.",
            "Requests Google's safety filters reject are not billed.",
        ],
    },
    auth: { inject: presets.auth.header("x-goog-api-key") },
    request: { baseUrl: "https://generativelanguage.googleapis.com" },
    timeouts: { requestMs: 120_000, runMs: 900_000, pollMs: 10_000 },
    usage: {
        credits: { default: { label: "US dollars" } },
    },
    output: {
        /** Google errors are `{error: {code, message, status}}`. */
        fromError: ({ data, utils }) => {
            const message = utils.json.optionalGet(
                data.output,
                "$.error.message",
            );
            const status = utils.json.optionalGet(
                data.output,
                "$.error.status",
            );
            return {
                message: typeof message === "string" && message !== ""
                    ? message
                    : "Gemini API error",
                ...(typeof status === "string" ? { code: status } : {}),
                raw: data.output,
            };
        },
    },
});
