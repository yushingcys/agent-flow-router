import { defineProvider, presets } from "@shared/core";
import { z } from "zod";

/**
 * Supadata (supadata.ai) — high-reliability video transcript extraction
 * (native captions + AI speech-to-text fallback), unified social media
 * metadata, AI structured video extraction, and YouTube Data endpoints across
 * YouTube, TikTok, Instagram, X (Twitter), and Facebook.
 *
 * REST API against `https://api.supadata.ai/v1/...`, auth via
 * `x-api-key: <SUPADATA_API_KEY>`.
 *
 * BILLING (design D26/D27). Supadata meters credits per organization
 * (Basic plan: $5 / 300 credits = $0.016667/credit):
 *   - Native transcript (including HTTP 206 transcript-unavailable),
 *     metadata, YouTube video/channel/playlist/search: 1 credit
 *   - AI-generated transcript (`mode=generate` or `auto` fallback): 2 credits/min
 *   - AI structured video extraction (`/v1/extract`): 5 credits/min (min 5)
 *   - Transcript translation (`/v1/youtube/transcript/translate`): 30 credits/min
 *
 * Every response carries the authoritative `x-billable-requests` header. A
 * provider-level `lifecycle.start` relay (the cloro pattern) reads it into
 * `state.data.creditsCharged` for `usage.consolidate`. Async endpoints
 * (`/v1/transcript`, `/v1/extract`, `/v1/youtube/transcript/batch`,
 * `/v1/youtube/video/batch`) override `lifecycle.start` + `lifecycle.poll` to
 * transparently poll until completion. Non-2xx responses settle at zero.
 */
export default defineProvider({
    name: "supadata",
    meta: {
        displayName: "Supadata",
        summary:
            "Video transcripts (native + AI fallback), unified social metadata, and YouTube data across YouTube, TikTok, Instagram, X, and Facebook.",
        description:
            "Extract timestamped or plain-text transcripts (with automatic AI " +
            "transcription fallback when native captions are unavailable), " +
            "unified social media metadata, and AI-structured video data from " +
            "YouTube, TikTok, Instagram, X (Twitter), Facebook, and public " +
            "media URLs, plus YouTube search, channels, playlists, and batch " +
            "jobs.",
        homepageUrl: "https://supadata.ai",
        docsUrl: "https://docs.supadata.ai",
        categories: ["youtube", "tiktok", "instagram", "twitter", "facebook"],
        notes: [
            "Every response reports actual credits consumed in the " +
            "`x-billable-requests` header, which settles the final charge.",
            "Native transcripts, metadata, and YouTube lookups cost 1 credit " +
            "(including HTTP 206 when a video has no native captions); AI " +
            "transcription costs 2 credits/min; AI extraction costs 5 " +
            "credits/min (min 5); transcript translation costs 30 credits/min.",
            "Long videos and AI jobs are automatically polled asynchronously " +
            "until completion.",
        ],
    },
    auth: { inject: presets.auth.header("x-api-key") },
    request: {
        baseUrl: "https://api.supadata.ai",
        headers: { Accept: "application/json" },
    },
    timeouts: { requestMs: 60_000, runMs: 300_000, pollMs: 3_000 },
    lifecycle: {
        state: z.strictObject({
            creditsCharged: z.number().nonnegative().optional(),
        }),
        start: async ({ utils }) => {
            const response = await utils.request();
            const raw = response.headers["x-billable-requests"];
            const parsed = raw !== undefined && /^\d+(\.\d+)?$/.test(raw.trim())
                ? Number(raw)
                : undefined;
            const creditsCharged =
                parsed !== undefined && Number.isFinite(parsed) && parsed > 0
                    ? parsed
                    : undefined;
            return {
                kind: "COMPLETED",
                httpStatus: response.status,
                output: response.body,
                ...(creditsCharged !== undefined
                    ? { state: { data: { creditsCharged } } }
                    : {}),
            };
        },
    },
    usage: {
        credits: {
            default: {
                label: "Supadata credits",
                description:
                    "Supadata API credits (Basic plan: $5 per 300 credits = $0.016667/credit).",
            },
        },
        consolidate: ({ data, utils }) => {
            const creditsCharged = utils.json.optionalGet(
                data.lifecycle?.state ?? null,
                "$.data.creditsCharged",
            );
            return {
                credits: {
                    ...(typeof creditsCharged === "number" &&
                            Number.isFinite(creditsCharged) &&
                            creditsCharged > 0
                        ? { default: creditsCharged }
                        : {}),
                },
            };
        },
    },
    output: {
        /** Supadata errors are `{error, message, details, documentationUrl?}`.
         *  Vendor non-2xx is DATA — the engine zero-bills it. */
        fromError: ({ data, utils }) => {
            const code = utils.json.optionalGet(data.output, "$.error");
            const msg = utils.json.optionalGet(data.output, "$.message");
            const details = utils.json.optionalGet(data.output, "$.details");
            const message = typeof details === "string" && details !== ""
                ? details
                : typeof msg === "string" && msg !== ""
                ? msg
                : typeof code === "string" && code !== ""
                ? code
                : "Supadata API error";
            return {
                message,
                ...(typeof code === "string" && code !== "" ? { code } : {}),
                raw: data.output,
            };
        },
    },
});
