import { z } from "zod";
import {
    zAspectRatio,
    zImageInput,
    zKeyframe,
    zReferenceAudio,
} from "../../../schema/video.ts";

/**
 * xAI `POST /v1/videos/generations` body for `grok-imagine-video-1.5` —
 * faithful vendor mirror (D25): optionality only, no defaults (those live
 * at the binding in endpoint.ts).
 */
export const zGrokImagineVideo15Body = z
    .object({
        prompt: z
            .string()
            .min(1)
            .describe(
                "Text prompt describing the scene, motion, dialogue, sound " +
                    "effects, or camera movement.",
            ),
        duration: z
            .number()
            .int()
            .min(1)
            .max(15)
            .describe("Video duration in whole seconds (1-15).")
            .optional(),
        aspect_ratio: zAspectRatio.optional(),
        resolution: z
            .enum(["480p", "720p", "1080p"])
            .describe(
                "Output resolution. Rates per second: $0.08 (480p), $0.14 " +
                    "(720p), $0.25 (1080p).",
            )
            .optional(),
        image: zImageInput
            .describe(
                "Optional starting frame image for image-to-video generation " +
                    "($0.01 per input image).",
            )
            .optional(),
        last_frame: zImageInput
            .describe(
                "Optional pinned ending frame image ($0.01 per input image).",
            )
            .optional(),
        keyframes: z
            .array(zKeyframe)
            .min(1)
            .max(14)
            .describe(
                "Optional timed interior keyframes pinned at specific " +
                    "timestamps ($0.01 per keyframe image).",
            )
            .optional(),
        reference_images: z
            .array(zImageInput)
            .min(1)
            .max(14)
            .describe(
                "Up to 14 reference images for character, object, or style " +
                    "consistency ($0.01 per image).",
            )
            .optional(),
        reference_audios: z
            .array(zReferenceAudio)
            .min(1)
            .max(3)
            .describe(
                "Up to 3 voice or audio references for native lip-synced " +
                    "speech and sound.",
            )
            .optional(),
    })
    .strict();
