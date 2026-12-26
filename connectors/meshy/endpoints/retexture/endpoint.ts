import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zRetextureBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Retexture",
        summary: "Generate new textures for an existing 3D model.",
        description: "Texture or retexture a 3D model from a text prompt, a " +
            "style image, or up to four views of the object. Takes a " +
            "finished Meshy task (including an untextured preview from Text " +
            "to 3D) or your own model file. Can keep the model's UV layout. " +
            "Returns output.model_urls and the texture maps. 10 credits, 15 " +
            "at 8K.",
        docsUrl: "https://docs.meshy.ai/api/v2/retexture",
        categories: ["3d-generation"],
        notes: [
            "Send exactly one of input_task_id and model_url, and exactly " +
            "one of texture_prompt, texture_image_url and " +
            "multiview_image_urls. Anything else is refused (free).",
        ],
    },
    request: { method: "POST", path: "/v2/retexture" },
    input: {
        schema: {
            body: zRetextureBody.extend({
                texture_resolution: zRetextureBody.shape.texture_resolution
                    .unwrap().default("2k"),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                texture: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "2K/4K texture",
                    consumes: { credit: "default", amount: 10 },
                },
                texture_8k: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "8K texture",
                    consumes: { credit: "default", amount: 15 },
                },
            },
        },
        estimate: ({ data }) => ({
            counts: data.input.body.texture_resolution === "8k"
                ? { texture_8k: 1 }
                : { texture: 1 },
        }),
        evidence: ({ data }) => ({
            counts: data.input.body.texture_resolution === "8k"
                ? { texture_8k: 1 }
                : { texture: 1 },
        }),
    },
});
