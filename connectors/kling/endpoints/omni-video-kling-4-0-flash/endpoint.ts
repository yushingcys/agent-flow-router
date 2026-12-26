import { defineEndpoint, UsageModelKind } from "@shared/core";
import { evidenceFlagshipVideo, videoLine } from "../../schema/flagship.ts";
import { zOmniVideoKling40FlashBody } from "./schema/inputs.ts";

/** Kling 4.0 Flash Omni: the 720p, 20 s tier of 4.0 Omni. */
const zSettings = zOmniVideoKling40FlashBody.shape.settings.unwrap();

export default defineEndpoint({
    meta: {
        displayName: "Kling 4.0 Flash Omni Video",
        summary:
            "Generate or edit 3-20s 720p video from a prompt plus up to 10 images and 5 videos.",
        description: "Generate video from any mix of a text prompt, a first " +
            "frame, reference images and reference videos, or edit a base " +
            "video, 3-20 seconds at 720p with Kling 4.0 Flash. Strengths: " +
            "up to 15 references in one request at the lowest price of the " +
            "4.0 family. Limits: 720p only, no middle or last frames, no " +
            "HDR; a video input bills input plus output seconds at 0.4 " +
            "units against 0.6 without one. Returns outputs[].url (MP4, " +
            "30-day link) with the generated duration. Suited for: video " +
            "restyling, reference-driven clips, drafts of 4.0 Omni work.",
        categories: ["video-generation"],
        docsUrl: "https://kling.ai/document-api/api/video/4-0-flash/video-omni",
        notes: [
            "settings.duration is required. To edit a base_video, pass its " +
            "own length in whole seconds.",
            "With a video input the billed seconds are output x 2, or " +
            "input + output when the input is longer. The pre-run hold " +
            "assumes 20 s of input, Kling's ceiling, and settles on the " +
            "real length.",
            "At most one base_video, 5 videos, 10 images and 15 references " +
            "in all; the videos together must run 3-20 s.",
            "settings.audio original keeps an input video's sound and " +
            "needs a base_video or feature_video.",
        ],
    },
    request: { method: "POST", path: "/omni-video/kling-4.0-flash" },
    input: {
        schema: {
            // `duration` is the limiting knob and REQUIRED (D25): omitted,
            // Kling reads it off the prompt or the base video, which no
            // hold can be deduced from.
            body: zOmniVideoKling40FlashBody.extend({
                settings: zSettings.extend({
                    resolution: zSettings.shape.resolution.unwrap()
                        .default("720p"),
                    duration: zSettings.shape.duration.unwrap(),
                }),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                "720p": videoLine(0.6, "720p seconds", "at 720p"),
                "720p_with_video": videoLine(
                    0.4,
                    "720p + video input seconds",
                    "of input plus output at 720p",
                ),
            },
        },
        /** The input length is unknowable before Kling reads the clips, so
         *  a video input holds Kling's 20 s ceiling for it. */
        estimate: ({ data }) => {
            const s = data.input.body.settings;
            const withVideo = data.input.body.contents.some((item) =>
                item.type === "feature_video" || item.type === "base_video"
            );
            return {
                counts: withVideo
                    ? { "720p_with_video": s.duration + 20 }
                    : { "720p": s.duration },
            };
        },
        evidence: evidenceFlagshipVideo,
    },
});
