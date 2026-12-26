import { defineEndpoint, UsageModelKind } from "@shared/core";
import {
    estimateFlagshipVideo,
    evidenceFlagshipVideo,
    videoLine,
} from "../../schema/flagship.ts";
import { zTextToVideoKling40Body } from "./schema/inputs.ts";

/**
 * Kling 4.0 text-to-video: single takes up to 30 s with audio, 4K and HDR.
 * The async machinery is the provider's; what lives here is the model's
 * identity, capability surface and rate card.
 */
const zSettings = zTextToVideoKling40Body.shape.settings.unwrap();

export default defineEndpoint({
    meta: {
        displayName: "Kling 4.0 Text to Video",
        summary:
            "Generate 3-30s video with sound from text, up to 4K and HDR; 4K and HDR raise the per-second rate.",
        description: "Turn a text prompt into a 3-30 second video with " +
            "sound at 720p/1080p/4k with Kling 4.0. Strengths: long single " +
            "takes, 4K and HDR output, prompts up to 26,000 characters " +
            "that can script the action shot by shot. Limits: 1 / 1.5 / " +
            "3.5 units per second at 720p / 1080p / 4k, HDR extra; text " +
            "only - for reference media use Kling 4.0 Omni. Returns " +
            "outputs[].url (MP4, 30-day link) with the generated duration. " +
            "Suited for: short films, ads, cinematic b-roll, dialogue " +
            "scenes.",
        categories: ["video-generation"],
        docsUrl: "https://kling.ai/document-api/api/video/4-0/text-to-video",
        notes: [
            "Defaults: 1080p, 10 seconds, SDR, 16:9. Set settings.duration " +
            "for any other length - the prompt does not change it.",
            "HDR needs 1080p or 4k and adds 0.3 / 0.5 units per second.",
        ],
    },
    request: { method: "POST", path: "/text-to-video/kling-4.0" },
    input: {
        schema: {
            // Kling's defaults at the BINDING (D25), `settings` prefaulted
            // so the price selectors materialize. Kling reads an omitted
            // duration off the prompt; pinning its 10 s fallback keeps the
            // hold deducible from the input alone (D24).
            body: zTextToVideoKling40Body.extend({
                settings: zSettings.extend({
                    resolution: zSettings.shape.resolution.unwrap()
                        .default("1080p"),
                    dynamic_range: zSettings.shape.dynamic_range.unwrap()
                        .default("sdr"),
                    duration: zSettings.shape.duration.unwrap().default(10),
                }).prefault({}),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                "720p": videoLine(1, "720p seconds", "at 720p"),
                "1080p": videoLine(1.5, "1080p seconds", "at 1080p"),
                "4k": videoLine(3.5, "4K seconds", "at 4K"),
                "1080p_hdr": videoLine(
                    0.3,
                    "1080p HDR surcharge seconds",
                    "on top, for HDR at 1080p",
                ),
                "4k_hdr": videoLine(
                    0.5,
                    "4K HDR surcharge seconds",
                    "on top, for HDR at 4K",
                ),
            },
        },
        estimate: estimateFlagshipVideo,
        evidence: evidenceFlagshipVideo,
    },
});
