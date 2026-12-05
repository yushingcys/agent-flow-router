import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zGrokImagineVideoBody } from "./schema/inputs.ts";

/**
 * xAI Grok Imagine Video (base model) — 1-15s at 480p ($0.05/s) or 720p
 * ($0.07/s) with native audio, image-to-video, and up to 7 reference images
 * ($0.002/image).
 */
export default defineEndpoint({
    meta: {
        displayName: "Grok Imagine Video (xAI)",
        summary:
            "Generate 1-15s video at 480p or 720p from text, image, or up to 7 reference images with native audio.",
        description:
            "Generate AI video with xAI Grok Imagine Video — 1-15 seconds " +
            "at 480p ($0.05/s) or 720p ($0.07/s), plus $0.002 per input " +
            "image. Supports text-to-video, image-to-video, and up to 7 " +
            "reference images with synchronized speech, sound effects, and " +
            "music. Use Grok Imagine Video 1.5 for 1080p, keyframes, and " +
            "voice references.",
        docsUrl: "https://docs.x.ai/docs/guides/video-generations",
        categories: ["video-generation"],
        notes: [
            "Output is billed per second by resolution: $0.05/s (480p), " +
            "$0.07/s (720p); input images add $0.002 each.",
            "Final settlement uses xAI's authoritative usage.cost_in_usd_ticks " +
            "when returned.",
        ],
    },
    endpoint: "/v1/videos/grok-imagine-video",
    request: { method: "POST", path: "/v1/videos/generations" },
    input: {
        schema: {
            body: zGrokImagineVideoBody.extend({
                duration: zGrokImagineVideoBody.shape.duration.unwrap()
                    .default(8),
                resolution: zGrokImagineVideoBody.shape.resolution.unwrap()
                    .default("720p"),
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
                "480p": {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.SECOND,
                    label: "480p seconds",
                    description: "$0.05 per output second at 480p",
                    consumes: { credit: "default", amount: 0.05 },
                },
                "720p": {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.SECOND,
                    label: "720p seconds",
                    description: "$0.07 per output second at 720p",
                    consumes: { credit: "default", amount: 0.07 },
                },
                "input_image": {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "input images",
                    description:
                        "$0.002 per input image (image, reference_images)",
                    consumes: { credit: "default", amount: 0.002 },
                },
            },
        },
        estimate: ({ data }) => {
            const body = data.input.body;
            const images = (body.image ? 1 : 0) +
                (body.reference_images?.length ?? 0);
            const imageLine = images > 0 ? { input_image: images } : {};
            return {
                counts: {
                    [body.resolution]: body.duration,
                    ...imageLine,
                },
            };
        },
        evidence: ({ data, utils, logger }) => {
            const body = data.input.body;
            const rawDuration = utils.json.optionalNum(
                data.output,
                "$.video.duration",
            );
            const seconds = rawDuration !== undefined && rawDuration > 0
                ? Math.round(rawDuration)
                : 0;
            if (seconds === 0) {
                logger.warn(
                    "xai task settled without video.duration — zero-billing output seconds",
                );
                return { counts: {} };
            }
            const images = (body.image ? 1 : 0) +
                (body.reference_images?.length ?? 0);
            const imageLine = images > 0 ? { input_image: images } : {};
            return {
                counts: {
                    [body.resolution]: seconds,
                    ...imageLine,
                },
            };
        },
    },
});
