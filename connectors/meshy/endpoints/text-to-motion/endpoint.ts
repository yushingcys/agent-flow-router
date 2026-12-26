import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zTextToMotionBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Text to Motion",
        summary: "Generate a character motion clip from a text description.",
        description: "Describe a movement and get a 2 to 10 second motion " +
            "clip. prime makes an FBX for 10 credits, swift a BVH for 3. " +
            "Play the clip on a rigged character by passing the returned id " +
            "to Animate Character as motion_task_id.",
        docsUrl: "https://docs.meshy.ai/api/v2/text-to-motion",
        categories: ["3d-generation"],
        notes: [
            "Meshy does not offer prime in the European Union, the United " +
            "Kingdom or South Korea, and its motions may not be used there " +
            "or to train AI models. Use swift for those regions.",
        ],
    },
    request: { method: "POST", path: "/v2/text-to-motion" },
    input: {
        schema: {
            body: zTextToMotionBody.extend({
                mode: zTextToMotionBody.shape.mode.unwrap().default("prime"),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                prime: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "prime clip",
                    consumes: { credit: "default", amount: 10 },
                },
                swift: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "swift clip",
                    consumes: { credit: "default", amount: 3 },
                },
            },
        },
        estimate: ({ data }) => ({ counts: { [data.input.body.mode]: 1 } }),
        evidence: ({ data }) => ({ counts: { [data.input.body.mode]: 1 } }),
    },
});
