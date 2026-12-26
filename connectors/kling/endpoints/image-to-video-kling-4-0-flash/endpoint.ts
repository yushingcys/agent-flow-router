import { defineEndpoint } from "@shared/core";
import {
    estimateFlagshipVideo,
    evidenceFlagshipVideo,
    videoLine,
} from "../../schema/flagship.ts";
import { zImageToVideoKling40FlashBody } from "./schema/inputs.ts";

/** Kling 4.0 Flash image-to-video: one first frame, 720p, up to 20 s. */
const zSettings = zImageToVideoKling40FlashBody.shape.settings.unwrap();

export default defineEndpoint({
    meta: {
        displayName: "Kling 4.0 Flash Image to Video",
        summary:
            "Animate one first-frame image into a 3-20s 720p video with sound at 0.6 units per second.",
        description: "Turn one first-frame image and a prompt into a 3-20 " +
            "second 720p video with sound with Kling 4.0 Flash. Strengths: " +
            "the lowest price of the 4.0 family (0.6 units per second). " +
            "Limits: 720p only, a first frame only - for middle and last " +
            "frames use Kling 4.0, for reference media Kling 4.0 Flash " +
            "Omni. Returns outputs[].url (MP4, 30-day link) with the " +
            "generated duration. Suited for: social clips, product " +
            "motion, drafts.",
        categories: ["video-generation"],
        docsUrl:
            "https://kling.ai/document-api/api/video/4-0-flash/image-to-video",
        notes: [
            "Defaults to 10 seconds. Set settings.duration for any other " +
            "length - the prompt does not change it.",
        ],
    },
    request: { method: "POST", path: "/image-to-video/kling-4.0-flash" },
    input: {
        schema: {
            // Kling's defaults at the BINDING (D25); its 10 s fallback is
            // pinned so the hold is deducible from the input (D24).
            body: zImageToVideoKling40FlashBody.extend({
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
