import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zVideoExtensionsBody } from "./schema/inputs.ts";

/**
 * xAI Grok Imagine Video Extensions — `POST /v1/videos/extensions`.
 *
 * Seamlessly extends an existing MP4 clip (2-15 seconds) from its final
 * frame by 2-10 seconds. Source clip length and resolution are inferred by
 * xAI, so the hold reserves the requested extension duration at 720p plus
 * the 15-second source-video input ceiling; final settlement uses xAI's
 * authoritative `usage.cost_in_usd_ticks`.
 */
export default defineEndpoint({
    meta: {
        displayName: "Grok Imagine Video Extensions (xAI)",
        summary:
            "Seamlessly extend an existing MP4 clip (2-15s) by 2-10 additional seconds from its final frame.",
        description:
            "Extend an existing MP4 video clip with xAI Grok Imagine Video — " +
            "continue the scene seamlessly from the source video's final " +
            "frame for 2-10 additional seconds guided by a text prompt. " +
            "Returns the combined video with inherited aspect ratio and " +
            "resolution. Billed $0.01/s for input video plus generated " +
            "extension seconds ($0.05/s at 480p or $0.07/s at 720p), settled " +
            "from xAI's exact usage.cost_in_usd_ticks.",
        docsUrl: "https://docs.x.ai/docs/guides/video-generations",
        categories: ["video-generation"],
        notes: [
            "Source clip must be MP4 (2-15 seconds); `duration` sets the " +
            "length of the newly appended segment (2-10 seconds, default 6).",
            "Up-front hold reserves the requested extension duration at the " +
            "720p ceiling plus the 15-second source input cap; unused hold " +
            "is released at settle via usage.cost_in_usd_ticks.",
        ],
    },
    request: { method: "POST", path: "/v1/videos/extensions" },
    input: {
        schema: {
            body: zVideoExtensionsBody.extend({
                duration: zVideoExtensionsBody.shape.duration.unwrap()
                    .default(6),
            }),
        },
        toRequest: ({ data, utils }) => ({
            ...data.input,
            body: utils.json.merge(data.input.body ?? {}, {
                model: "grok-imagine-video",
            }),
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                "output_second": {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.SECOND,
                    label: "extended output seconds (up to 720p)",
                    description:
                        "$0.05/s (480p) or $0.07/s (720p); estimated at 720p ceiling, settled from usage.cost_in_usd_ticks",
                    consumes: { credit: "default", amount: 0.07 },
                },
                "input_video_second": {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.SECOND,
                    label: "input video seconds",
                    description: "$0.01 per second of source input video",
                    consumes: { credit: "default", amount: 0.01 },
                },
            },
        },
        estimate: ({ data }) => ({
            counts: {
                output_second: data.input.body.duration,
                input_video_second: 15,
            },
        }),
        evidence: ({ data, utils, logger }) => {
            const rawDuration = utils.json.optionalNum(
                data.output,
                "$.video.duration",
            );
            const totalSeconds = rawDuration !== undefined && rawDuration > 0
                ? Math.round(rawDuration)
                : 0;
            if (totalSeconds === 0) {
                logger.warn(
                    "xai extension task settled without video.duration — zero-billing",
                );
                return { counts: {} };
            }
            const extSeconds = data.input.body.duration;
            const inputSeconds = Math.max(0, totalSeconds - extSeconds);
            return {
                counts: {
                    output_second: extSeconds,
                    ...(inputSeconds > 0
                        ? { input_video_second: inputSeconds }
                        : {}),
                },
            };
        },
    },
});
