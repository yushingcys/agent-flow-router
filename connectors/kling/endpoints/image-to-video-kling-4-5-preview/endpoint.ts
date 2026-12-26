import { defineEndpoint, UsageModelKind } from "@shared/core";
import {
    estimateFlagshipVideo,
    evidenceFlagshipVideo,
    videoLine,
} from "../../schema/flagship.ts";
import { zImageToVideoKling45PreviewBody } from "./schema/inputs.ts";

/** Kling 4.5 Preview image-to-video: first/last frame or up to 9 reference
 *  images, takes up to 45 s, with the same 480p draft mode as text. */
const zSettings = zImageToVideoKling45PreviewBody.shape.settings.unwrap();

export default defineEndpoint({
    meta: {
        displayName: "Kling 4.5 Preview Image to Video",
        summary:
            "Generate 3-45s video from a first/last frame or up to 9 reference images, at 1080p or as a 480p draft.",
        description: "Turn images and a prompt into a 3-45 second video at " +
            "480p or 1080p with Kling 4.5 Preview, either from a first " +
            "frame (optionally a last frame) or from 1-9 reference images. " +
            "Strengths: the longest single takes in the family, " +
            "multi-image reference, and draft mode - render at 480p (0.42 " +
            "units per second), check it, then finish it at 1080p with " +
            "/draft-to-video/kling-4.5-preview. Limits: 1.57 units per " +
            "second at 1080p; a preview model. Returns outputs[].url (MP4, " +
            "30-day link), and for a draft its outputs[].id and " +
            "expires_at. Suited for: long image-led scenes, consistent " +
            "characters and products.",
        categories: ["video-generation"],
        docsUrl:
            "https://kling.ai/document-api/api/video/4-5-preview/image-to-video",
        notes: [
            "Defaults: 1080p and 30 seconds, which is 47.1 units. Set " +
            "settings.duration for any other length - the prompt does not " +
            "change it.",
            "Frames and refer_image items cannot be mixed, and a " +
            "last_frame needs a first_frame.",
            "With refer_image items the prompt is required, every image " +
            "needs an id, and the prompt must name each one as @<id>.",
            "settings.aspect_ratio applies to refer_image requests only; " +
            "with frames the output follows the first frame.",
            "Multi-image videos may open with a brief grid of the " +
            "reference images; trim it if it shows.",
            "A 480p result is a draft: pass its outputs[].id as draft_id to " +
            "/draft-to-video/kling-4.5-preview within 14 days " +
            "(outputs[].expires_at).",
        ],
    },
    request: { method: "POST", path: "/image-to-video/kling-4.5-preview" },
    input: {
        schema: {
            // Kling's defaults at the BINDING (D25); its 30 s fallback is
            // pinned so the hold is deducible from the input (D24).
            body: zImageToVideoKling45PreviewBody.extend({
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
