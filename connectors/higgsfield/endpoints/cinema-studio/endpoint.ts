import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zCinemaStudioBody } from "./schema/inputs.ts";

/**
 * Cinema Studio bills video tokens: ceil((input video seconds + output
 * seconds) x width x height x 24 / 1024). Higgsfield does not list the pixel
 * sizes, but its published list prices per second ($0.2056 at 480p, $0.4622
 * at 720p) are those of 854x480 and 1280x720, which the fns below use for
 * every aspect ratio.
 */
export default defineEndpoint({
    meta: {
        displayName: "Higgsfield Cinema Studio 4.0",
        summary:
            "Direct 4 to 30 second shots from text or references, with 33 camera moves, lenses, lighting and color presets.",
        description: "Generate cinematic video from a prompt, or from " +
            "reference images, videos and audio that keep a character, " +
            "product or place consistent. Choose the camera move (dolly, " +
            "crane, orbit, whip pan, bullet time and more), lens, aperture, " +
            "camera body, light, era, genre, pacing and color grade, or " +
            "leave any of them to the model. Up to 720p with generated " +
            "sound. List price $0.21 per second at 480p and $0.46 at 720p.",
        docsUrl:
            "https://docs.higgsfield.ai/docs/models/cinema-studio-4/generate",
        categories: ["video-generation"],
        notes: [
            "At most 50 references in total. Each token in the prompt must " +
            "match an attached file of that kind.",
            "With video references the hold assumes their 30 second maximum; " +
            "the bill is Higgsfield's own quote for the request.",
        ],
    },
    request: { method: "POST", path: "/higgsfield/cinema-studio/4.0" },
    input: {
        schema: {
            body: zCinemaStudioBody.extend({
                duration: zCinemaStudioBody.shape.duration.unwrap().default(5),
                resolution: zCinemaStudioBody.shape.resolution.unwrap()
                    .default("720p"),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                tokens: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.TOKEN,
                    label: "video tokens",
                    description: "$0.0214 per 1000, without video references",
                    consumes: { credit: "default", amount: 0.0000214 },
                },
                tokens_video_input: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.TOKEN,
                    label: "video tokens, video references",
                    description: "$0.01284 per 1000, input video included",
                    consumes: { credit: "default", amount: 0.00001284 },
                },
            },
        },
        estimate: ({ data }) => {
            const body = data.input.body;
            const withVideo = (body.video_urls?.length ?? 0) > 0;
            const pixels = body.resolution === "480p" ? 854 * 480 : 1280 * 720;
            const tokens = Math.ceil(
                (body.duration + (withVideo ? 30 : 0)) * pixels * 24 / 1024,
            );
            return {
                counts: withVideo ? { tokens_video_input: tokens } : { tokens },
            };
        },
        evidence: ({ data }) => {
            const body = data.input.body;
            if ((body.video_urls?.length ?? 0) > 0) {
                // the input length is never reported: read the tokens back
                // from the quoted price
                const state = data.lifecycle?.state.data as { usd: number };
                return {
                    counts: {
                        tokens_video_input: Math.round(state.usd / 0.00001284),
                    },
                };
            }
            const pixels = body.resolution === "480p" ? 854 * 480 : 1280 * 720;
            return {
                counts: {
                    tokens: Math.ceil(body.duration * pixels * 24 / 1024),
                },
            };
        },
    },
});
