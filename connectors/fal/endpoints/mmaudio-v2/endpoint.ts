import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zMmaudioBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "MMAudio V2 Video to Audio",
        summary: "Add synchronized sound to a silent video, $0.001 per second.",
        description: "Generate sound effects and ambience that match what " +
            "happens on screen, guided by a prompt, and return the video " +
            "with the new soundtrack. Up to 30 seconds. $0.001 per second " +
            "of audio.",
        docsUrl: "https://fal.ai/models/fal-ai/mmaudio-v2",
        categories: ["audio", "video-enhancement"],
        notes: [
            "Set duration to the length of the clip: fal makes 8 seconds by " +
            "default, whatever the video's length.",
        ],
    },
    request: { method: "POST", path: "/fal-ai/mmaudio-v2" },
    input: {
        schema: {
            body: zMmaudioBody.extend({
                duration: zMmaudioBody.shape.duration.unwrap().default(8),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.SECOND,
            label: "seconds of audio",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: ({ data }) => ({
            counts: { SECOND: data.input.body.duration },
        }),
        // the result carries no length; fal makes the length it was asked for
        evidence: ({ data }) => ({
            counts: { SECOND: data.input.body.duration },
        }),
    },
});
