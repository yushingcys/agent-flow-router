import { defineEndpoint } from "@shared/core";
import { countGeneration, generationModel } from "../../schema/generation.ts";
import { zTextTo3dBody } from "./schema/inputs.ts";

const shape = zTextTo3dBody.shape;

export default defineEndpoint({
    meta: {
        displayName: "Meshy Text to 3D",
        summary:
            "Generate a textured 3D model, or an untextured preview mesh, from a text prompt.",
        description: "Generate a 3D model from a text prompt of up to 800 " +
            "characters. One call makes a textured model; should_texture " +
            "false makes an untextured preview mesh, which you can texture " +
            "later by passing the task id to Retexture. Pick the geometry " +
            "model for the job: Meshy 7.5 for detailed assets, the Smart " +
            "Topology models for low-poly game assets at a set face count, " +
            "Meshy 6 Lite for cheap drafts. Returns output.model_urls per " +
            "format plus texture maps and a preview. 20 credits for a " +
            "standard mesh (10 for T3, 5 for the light models), 10 more for " +
            "a texture (15 at 8K), 5 for 2k/4k geometry, 10 for a low-poly " +
            "twin.",
        docsUrl: "https://docs.meshy.ai/api/v2/text-to-3d",
        categories: ["3d-generation"],
        notes: [
            "A textured request without texture_model is refused (free): " +
            "Meshy has no default texture model. meshy-7 suits most uses.",
            "Two-step flow: run with should_texture false to check the " +
            "shape, then pass the returned id to Retexture. It costs the " +
            "same as one textured call.",
        ],
    },
    request: { method: "POST", path: "/v2/text-to-3d" },
    input: {
        schema: {
            // the four price selectors, at Meshy's documented defaults
            body: zTextTo3dBody.extend({
                ai_model: shape.ai_model.unwrap().default("latest"),
                should_texture: shape.should_texture.unwrap().default(true),
                texture_resolution: shape.texture_resolution.unwrap()
                    .default("2k"),
                geometry_resolution: shape.geometry_resolution.unwrap()
                    .default("standard"),
            }),
        },
    },
    usage: {
        model: generationModel,
        estimate: countGeneration,
        evidence: countGeneration,
    },
});
