import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zGrokImagineVideo15Body } from "./schema/inputs.ts";

/**
 * xAI Grok Imagine Video 1.5 — flagship tier: 1-15s native 480p/720p/1080p
 * video with synchronized lip-synced dialogue, sound effects, and music,
 * starting/ending frames, timed keyframes, up to 14 reference images, and up
 * to 3 voice references.
 */
export default defineEndpoint({
    meta: {
        displayName: "Grok Imagine Video 1.5 (xAI)",
        summary:
            "Generate 1-15s video up to 1080p with native lip-synced audio, keyframes, and up to 14 reference images.",
        description:
            "Generate AI video with xAI's flagship Grok Imagine Video 1.5 " +
            "model — 1-15 seconds at 480p ($0.08/s), 720p ($0.14/s), or " +
            "native 1080p ($0.25/s), plus $0.01 per input image. Supports " +
            "text-to-video, image-to-video (starting and ending frames), " +
            "timed keyframes, up to 14 reference images, and up to 3 voice " +
            "references for native lip-synced speech, sound effects, and " +
            "music. Ideal for high-impact social videos, meme/parody clips " +
            "with dialogue, ads, and character-consistent multi-shot scenes.",
        docsUrl: "https://docs.x.ai/docs/guides/video-generations",
        categories: ["video-generation"],
        notes: [
            "Output is billed per second by resolution: $0.08/s (480p), " +
            "$0.14/s (720p), $0.25/s (1080p); input images (image, " +
            "last_frame, keyframes, reference_images) add $0.01 each.",
            "Final settlement uses xAI's authoritative usage.cost_in_usd_ticks " +
            "when returned.",
        ],
    },
    endpoint: "/v1/videos/grok-imagine-video-1.5",
    request: { method: "POST", path: "/v1/videos/generations" },
    input: {
        schema: {
            body: zGrokImagineVideo15Body.extend({
                duration: zGrokImagineVideo15Body.shape.duration.unwrap()
                    .default(8),
                resolution: zGrokImagineVideo15Body.shape.resolution.unwrap()
                    .default("720p"),
            }),
        },
        toRequest: ({ data, utils }) => ({
            ...data.input,
            body: utils.json.merge(data.input.body ?? {}, {
                model: "grok-imagine-video-1.5",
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
                    description: "$0.08 per output second at 480p",
                    consumes: { credit: "default", amount: 0.08 },
                },
                "720p": {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.SECOND,
                    label: "720p seconds",
                    description: "$0.14 per output second at 720p",
                    consumes: { credit: "default", amount: 0.14 },
                },
                "1080p": {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.SECOND,
                    label: "1080p seconds",
                    description: "$0.25 per output second at 1080p",
                    consumes: { credit: "default", amount: 0.25 },
                },
                "input_image": {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "input images",
                    description:
                        "$0.01 per input image (image, last_frame, keyframes, reference_images)",
                    consumes: { credit: "default", amount: 0.01 },
                },
            },
        },
        estimate: ({ data }) => {
            const body = data.input.body;
            const images = (body.image ? 1 : 0) +
                (body.last_frame ? 1 : 0) +
                (body.keyframes?.length ?? 0) +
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
                (body.last_frame ? 1 : 0) +
                (body.keyframes?.length ?? 0) +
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
