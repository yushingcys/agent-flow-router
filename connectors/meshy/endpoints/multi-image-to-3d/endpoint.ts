import { defineEndpoint } from "@shared/core";
import { countGeneration, generationModel } from "../../schema/generation.ts";
import { zMultiImageTo3dBody } from "./schema/inputs.ts";

const shape = zMultiImageTo3dBody.shape;

export default defineEndpoint({
    meta: {
        displayName: "Meshy Multi-Image to 3D",
        summary: "Turn 1 to 4 views of one object into a 3D model.",
        description: "Rebuild a real object in 3D from up to four photos " +
            "taken from different angles, which fixes the guesswork about " +
            "the sides one photo cannot show. Textured or mesh only. " +
            "Returns output.model_urls per format plus texture maps and " +
            "previews. 20 credits for the mesh (5 with Meshy 6 Lite), 10 " +
            "more for a texture (15 at 8K), 5 for 2k/4k geometry, 10 for a " +
            "low-poly twin.",
        docsUrl: "https://docs.meshy.ai/api/v2/multi-image-to-3d",
        categories: ["3d-generation"],
        notes: [
            "Send image_urls or input_task_id. With both, Meshy uses " +
            "input_task_id; with neither, it refuses the request (free).",
            "A textured request without texture_model is refused (free): " +
            "Meshy has no default texture model. meshy-7 suits most uses.",
        ],
    },
    request: { method: "POST", path: "/v2/multi-image-to-3d" },
    input: {
        schema: {
            body: zMultiImageTo3dBody.extend({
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
