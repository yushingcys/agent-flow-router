import { defineEndpoint, UsageModelKind } from "@shared/core";
import { evidenceFlagshipVideo, videoLine } from "../../schema/flagship.ts";
import { zOmniVideoKling40Body } from "./schema/inputs.ts";

/**
 * Kling 4.0 Omni: reference images, keyframes, reference videos or a base
 * video to edit in one request. Any video input moves the whole run to the
 * with-video rate, billed on input plus output seconds.
 */
const zSettings = zOmniVideoKling40Body.shape.settings.unwrap();

export default defineEndpoint({
    meta: {
        displayName: "Kling 4.0 Omni Video",
        summary:
            "Generate or edit 3-30s video from a prompt plus up to 10 images and 5 videos, up to 4K and HDR.",
        description: "Generate video from any mix of a text prompt, " +
            "keyframes, reference images and reference videos, or edit a " +
            "base video (change subjects, style, weather, camera), 3-30 " +
            "seconds at 720p/1080p/4k with Kling 4.0. Strengths: up to 15 " +
            "references in one request, 4K and HDR, generated or original " +
            "audio. Limits: a video input bills input plus output seconds " +
            "at 0.6 / 0.9 / 2.1 units (720p / 1080p / 4k) against 1 / 1.5 " +
            "/ 3.5 without one. Returns outputs[].url (MP4, 30-day link) " +
            "with the generated duration. Suited for: video editing and " +
            "restyling, character-consistent scenes, reference-driven ads.",
        categories: ["video-generation"],
        docsUrl: "https://kling.ai/document-api/api/video/4-0/video-omni",
        notes: [
            "settings.duration is required. To edit a base_video, pass its " +
            "own length in whole seconds.",
            "With a video input the billed seconds are output x 2, or " +
            "input + output when the input is longer. The pre-run hold " +
            "assumes 30 s of input, Kling's ceiling, and settles on the " +
            "real length.",
            "At most one base_video, 5 videos, 10 images and 15 references " +
            "in all; the videos together must run 3-30 s.",
            "An id is required on each image when several middle_frame or " +
            "refer_image items are sent. List first_frame first and " +
            "last_frame last.",
            "settings.audio original keeps an input video's sound and " +
            "needs a base_video or feature_video.",
            "HDR needs 1080p or 4k and adds 0.3 / 0.5 units per output " +
            "second.",
        ],
    },
    request: { method: "POST", path: "/omni-video/kling-4.0" },
    input: {
        schema: {
            // `duration` is the limiting knob and REQUIRED (D25): omitted,
            // Kling reads it off the prompt or the base video, which no
            // hold can be deduced from.
            body: zOmniVideoKling40Body.extend({
                settings: zSettings.extend({
                    resolution: zSettings.shape.resolution.unwrap()
                        .default("1080p"),
                    dynamic_range: zSettings.shape.dynamic_range.unwrap()
                        .default("sdr"),
                    duration: zSettings.shape.duration.unwrap(),
                }),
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
                "720p_with_video": videoLine(
                    0.6,
                    "720p + video input seconds",
                    "of input plus output at 720p",
                ),
                "1080p_with_video": videoLine(
                    0.9,
                    "1080p + video input seconds",
                    "of input plus output at 1080p",
                ),
                "4k_with_video": videoLine(
                    2.1,
                    "4K + video input seconds",
                    "of input plus output at 4K",
                ),
                "1080p_hdr": videoLine(
                    0.3,
                    "1080p HDR surcharge seconds",
                    "of output on top, for HDR at 1080p",
                ),
                "4k_hdr": videoLine(
                    0.5,
                    "4K HDR surcharge seconds",
                    "of output on top, for HDR at 4K",
                ),
            },
        },
        /** The input length is unknowable before Kling reads the clips, so
         *  a video input holds Kling's 30 s ceiling for it. */
        estimate: ({ data }) => {
            const s = data.input.body.settings;
            const withVideo = data.input.body.contents.some((item) =>
                item.type === "feature_video" || item.type === "base_video"
            );
            return {
                counts: {
                    [s.resolution + (withVideo ? "_with_video" : "")]:
                        s.duration + (withVideo ? 30 : 0),
                    ...(s.dynamic_range === "hdr" && s.resolution !== "720p"
                        ? { [s.resolution + "_hdr"]: s.duration }
                        : {}),
                },
            };
        },
        evidence: evidenceFlagshipVideo,
    },
});
