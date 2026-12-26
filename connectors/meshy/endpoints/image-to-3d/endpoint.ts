import { defineEndpoint } from "@shared/core";
import { countGeneration, generationModel } from "../../schema/generation.ts";
import { zImageTo3dBody } from "./schema/inputs.ts";

const shape = zImageTo3dBody.shape;

export default defineEndpoint({
    meta: {
        displayName: "Meshy Image to 3D",
        summary: "Turn one image of an object or character into a 3D model.",
        description: "Turn a single photo or drawing into a 3D model, " +
            "textured or mesh only. Pick the geometry model for the job: " +
            "Meshy 7.5 for detailed assets, the Smart Topology models for " +
            "low-poly game assets at a set (or automatic) face count, Meshy " +
            "6 Lite for cheap drafts. Returns output.model_urls per format " +
            "plus texture maps and previews. 20 credits for a standard mesh " +
            "(10 for T3, 5 for the light models), 10 more for a texture (15 " +
            "at 8K), 5 for 2k/4k geometry, 10 for a low-poly twin.",
        docsUrl: "https://docs.meshy.ai/api/v2/image-to-3d",
        categories: ["3d-generation"],
        notes: [
            "Send image_url or input_task_id. With both, Meshy uses " +
            "input_task_id; with neither, it refuses the request (free).",
            "A textured request without texture_model is refused (free): " +
            "Meshy has no default texture model. meshy-7 suits most uses.",
        ],
    },
    request: { method: "POST", path: "/v2/image-to-3d" },
    input: {
        schema: {
            body: zImageTo3dBody.extend({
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
