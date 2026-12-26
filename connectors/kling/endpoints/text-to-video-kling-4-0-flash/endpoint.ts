import { defineEndpoint } from "@shared/core";
import {
    estimateFlagshipVideo,
    evidenceFlagshipVideo,
    videoLine,
} from "../../schema/flagship.ts";
import { zTextToVideoKling40FlashBody } from "./schema/inputs.ts";

/** Kling 4.0 Flash text-to-video: the cheap 720p tier of 4.0, up to 20 s. */
const zSettings = zTextToVideoKling40FlashBody.shape.settings.unwrap();

export default defineEndpoint({
    meta: {
        displayName: "Kling 4.0 Flash Text to Video",
        summary:
            "Generate 3-20s 720p video with sound from text at 0.6 units per second.",
        description: "Turn a text prompt into a 3-20 second 720p video " +
            "with sound with Kling 4.0 Flash. Strengths: the lowest price " +
            "of the 4.0 family (0.6 units per second against 1 for Kling " +
            "4.0 at 720p), prompts up to 26,000 characters. Limits: 720p " +
            "only, no HDR, 20 seconds at most. Returns outputs[].url (MP4, " +
            "30-day link) with the generated duration. Suited for: social " +
            "clips, drafts, high-volume generation.",
        categories: ["video-generation"],
        docsUrl:
            "https://kling.ai/document-api/api/video/4-0-flash/text-to-video",
        notes: [
            "Defaults: 10 seconds, 16:9. Set settings.duration for any " +
            "other length - the prompt does not change it.",
        ],
    },
    request: { method: "POST", path: "/text-to-video/kling-4.0-flash" },
    input: {
        schema: {
            // Kling's defaults at the BINDING (D25); its 10 s fallback is
            // pinned so the hold is deducible from the input (D24).
            body: zTextToVideoKling40FlashBody.extend({
                settings: zSettings.extend({
                    resolution: zSettings.shape.resolution.unwrap()
                        .default("720p"),
                    duration: zSettings.shape.duration.unwrap().default(10),
                }).prefault({}),
            }),
        },
    },
    usage: {
        model: videoLine(0.6, "720p seconds", "at 720p"),
        estimate: estimateFlagshipVideo,
        evidence: evidenceFlagshipVideo,
    },
});
