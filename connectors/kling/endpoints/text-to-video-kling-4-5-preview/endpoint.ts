import { defineEndpoint, UsageModelKind } from "@shared/core";
import {
    estimateFlagshipVideo,
    evidenceFlagshipVideo,
    videoLine,
} from "../../schema/flagship.ts";
import { zTextToVideoKling45PreviewBody } from "./schema/inputs.ts";

/** Kling 4.5 Preview text-to-video: takes up to 45 s, with a cheap 480p
 *  draft mode whose result /draft-to-video/kling-4.5-preview finishes. */
const zSettings = zTextToVideoKling45PreviewBody.shape.settings.unwrap();

export default defineEndpoint({
    meta: {
        displayName: "Kling 4.5 Preview Text to Video",
        summary:
            "Generate 3-45s video from text at 1080p, or a cheap 480p draft to finish later.",
        description: "Turn a text prompt into a 3-45 second video at 480p " +
            "or 1080p with Kling 4.5 Preview. Strengths: the longest single " +
            "takes in the family, prompts up to 52,000 characters, and " +
            "draft mode - render at 480p (0.42 units per second), check " +
            "it, then turn that draft into the 1080p final cut with " +
            "/draft-to-video/kling-4.5-preview. Limits: 1.57 units per " +
            "second at 1080p; a preview model. Returns outputs[].url (MP4, " +
            "30-day link), and for a draft its outputs[].id and " +
            "expires_at. Suited for: long scenes, narrative clips, " +
            "iterating cheaply before a final render.",
        categories: ["video-generation"],
        docsUrl:
            "https://kling.ai/document-api/api/video/4-5-preview/text-to-video",
        notes: [
            "Defaults: 1080p and 30 seconds, which is 47.1 units. Set " +
            "settings.duration for any other length - the prompt does not " +
            "change it.",
            "A 480p result is a draft: pass its outputs[].id as draft_id to " +
            "/draft-to-video/kling-4.5-preview within 14 days " +
            "(outputs[].expires_at).",
        ],
    },
    request: { method: "POST", path: "/text-to-video/kling-4.5-preview" },
    input: {
        schema: {
            // Kling's defaults at the BINDING (D25); its 30 s fallback is
            // pinned so the hold is deducible from the input (D24).
            body: zTextToVideoKling45PreviewBody.extend({
                settings: zSettings.extend({
                    resolution: zSettings.shape.resolution.unwrap()
                        .default("1080p"),
                    duration: zSettings.shape.duration.unwrap().default(30),
                }).prefault({}),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                "480p": videoLine(0.42, "480p draft seconds", "at 480p"),
                "1080p": videoLine(1.57, "1080p seconds", "at 1080p"),
            },
        },
        estimate: estimateFlagshipVideo,
        evidence: evidenceFlagshipVideo,
    },
});
