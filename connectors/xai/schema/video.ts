import { z } from "zod";

/**
 * Shared schema fragments for xAI Grok Imagine Video endpoints.
 *
 * `.regex()` is used instead of `.refine()` so `z.toJSONSchema` compiles it
 * into a JSON Schema `pattern` enforced before the wire.
 */
export const zMediaUrl = z
    .string()
    .regex(
        /^(https:\/\/\S+|data:[a-zA-Z0-9.+\/-]+;base64,[A-Za-z0-9+/=\s]+)$/,
        "must be a public https:// URL or a base64 data: URI",
    )
    .describe("Public https:// URL or base64 data: URI.");

export const zImageInput = z
    .object({
        url: zMediaUrl.describe(
            "Image URL (public https:// URL or base64 data: URI).",
        ),
    })
    .strict();

export const zVideoInput = z
    .object({
        url: zMediaUrl.describe(
            "Source MP4 video URL (public https:// URL or base64 data: URI).",
        ),
    })
    .strict();

export const zAspectRatio = z
    .enum(["16:9", "4:3", "1:1", "9:16", "3:4", "3:2", "2:3"])
    .describe(
        "Output aspect ratio. Omit for image-to-video to inherit the source " +
            'image aspect ratio; defaults to "16:9" for text-to-video.',
    );

export const zKeyframe = z
    .object({
        image: zImageInput.describe("Keyframe image to pin at timestamp_s."),
        timestamp_s: z
            .number()
            .min(0)
            .max(15)
            .describe("Timestamp in seconds where this keyframe is pinned."),
    })
    .strict();

export const zReferenceAudio = z
    .object({
        voice_id: z
            .string()
            .min(1)
            .describe('Preset voice identifier (for example "eve").')
            .optional(),
        url: zMediaUrl
            .describe("Reference audio clip URL or base64 data: URI.")
            .optional(),
    })
    .strict();
