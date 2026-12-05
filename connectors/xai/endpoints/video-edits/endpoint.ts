import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zVideoEditsBody } from "./schema/inputs.ts";

/**
 * xAI Grok Imagine Video Edits — `POST /v1/videos/edits`.
 *
 * Modifies an existing MP4 video clip (up to 8.7 seconds) from natural
 * language instructions while preserving source duration, aspect ratio, and
 * resolution (up to 720p). Because source duration and resolution are not
 * known before upstream inspects the video, the pre-run hold reserves the
 * upstream ceiling (9s input + 9s 720p output = $0.72), and final settlement
 * uses xAI's authoritative `usage.cost_in_usd_ticks` (releasing the unused
 * hold).
 */
export default defineEndpoint({
    meta: {
        displayName: "Grok Imagine Video Edits (xAI)",
        summary:
            "Edit an existing MP4 clip (up to 8.7s) with text instructions while preserving motion and framing.",
        description:
            "Edit an existing MP4 video clip with xAI Grok Imagine Video — " +
            "change outfits, swap backgrounds, adjust lighting, or add/remove " +
            "objects via natural-language instructions while preserving the " +
            "source clip's duration, aspect ratio, and resolution (capped at " +
            "720p). Accepts source videos up to 8.7 seconds. Billed $0.01/s " +
            "for input video plus output seconds ($0.05/s at 480p or $0.07/s " +
            "at 720p). Reserves the 9-second 720p ceiling ($0.72) up front " +
            "and settles on xAI's exact usage.cost_in_usd_ticks.",
        docsUrl: "https://docs.x.ai/docs/guides/video-generations",
        categories: ["video-generation"],
        notes: [
            "Source clip must be MP4 (H.264, H.265, or AV1) and at most 8.7 " +
            "seconds long; output inherits duration, aspect ratio, and " +
            "resolution (max 720p).",
            "Up-front hold reserves the 9-second 720p ceiling ($0.72); any " +
            "unused hold is released when settled via usage.cost_in_usd_ticks.",
        ],
    },
    request: { method: "POST", path: "/v1/videos/edits" },
    input: {
        schema: { body: zVideoEditsBody },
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
                    label: "output seconds (up to 720p)",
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
        estimate: () => ({
            counts: {
                output_second: 9,
                input_video_second: 9,
            },
        }),
        evidence: ({ data, utils, logger }) => {
            const rawDuration = utils.json.optionalNum(
                data.output,
                "$.video.duration",
            );
            const seconds = rawDuration !== undefined && rawDuration > 0
                ? Math.round(rawDuration)
                : 0;
            if (seconds === 0) {
                logger.warn(
                    "xai edit task settled without video.duration — zero-billing",
                );
                return { counts: {} };
            }
            return {
                counts: {
                    output_second: seconds,
                    input_video_second: seconds,
                },
            };
        },
    },
});
