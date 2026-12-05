import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zGrokImagineVideo15LiteBody } from "./schema/inputs.ts";

/**
 * xAI Grok Imagine Video 1.5 Lite — fast, budget tier: 1-15s up to 1080p
 * starting at $0.02/s (480p) and $0.03/s (720p).
 */
export default defineEndpoint({
    meta: {
        displayName: "Grok Imagine Video 1.5 Lite (xAI)",
        summary:
            "Fast, budget 1-15s video up to 1080p from text or images starting at $0.02/s.",
        description:
            "Generate AI video rapidly and affordably with xAI Grok Imagine " +
            "Video 1.5 Lite — 1-15 seconds at 480p ($0.02/s), 720p ($0.03/s), " +
            "or 1080p ($0.14/s), plus $0.01 per input image. Supports " +
            "text-to-video, image-to-video, and reference images with native " +
            "synchronized audio. Ideal for rapid iteration, high-volume " +
            "meme/social clips, and draft previews.",
        docsUrl: "https://docs.x.ai/docs/guides/video-generations",
        categories: ["video-generation"],
        notes: [
            "Output is billed per second by resolution: $0.02/s (480p), " +
            "$0.03/s (720p), $0.14/s (1080p); input images add $0.01 each.",
            "Final settlement uses xAI's authoritative usage.cost_in_usd_ticks " +
            "when returned.",
        ],
    },
    endpoint: "/v1/videos/grok-imagine-video-1.5-lite",
    request: { method: "POST", path: "/v1/videos/generations" },
    input: {
        schema: {
            body: zGrokImagineVideo15LiteBody.extend({
                duration: zGrokImagineVideo15LiteBody.shape.duration.unwrap()
                    .default(8),
                resolution: zGrokImagineVideo15LiteBody.shape.resolution
                    .unwrap().default("720p"),
            }),
        },
        toRequest: ({ data, utils }) => ({
            ...data.input,
            body: utils.json.merge(data.input.body ?? {}, {
                model: "grok-imagine-video-1.5-lite",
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
                    description: "$0.02 per output second at 480p",
                    consumes: { credit: "default", amount: 0.02 },
                },
                "720p": {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.SECOND,
                    label: "720p seconds",
                    description: "$0.03 per output second at 720p",
                    consumes: { credit: "default", amount: 0.03 },
                },
                "1080p": {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.SECOND,
                    label: "1080p seconds",
                    description: "$0.14 per output second at 1080p",
                    consumes: { credit: "default", amount: 0.14 },
                },
                "input_image": {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "input images",
                    description:
                        "$0.01 per input image (image, reference_images)",
                    consumes: { credit: "default", amount: 0.01 },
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
