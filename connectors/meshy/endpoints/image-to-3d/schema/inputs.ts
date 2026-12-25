import { z } from "zod";
import { zImageUrl, zTaskId } from "../../../schema/common.ts";
import {
    generationFields,
    imageGenerationFields,
    zSmartModel,
} from "../../../schema/generation.ts";

/** `POST /v2/image-to-3d` body (v2 OpenAPI, 2026-12-25). */
export const zImageTo3dBody = z.object({
    image_url: zImageUrl("the image to turn into a model").optional(),
    input_task_id: zTaskId(
        "Finished Text to Image or Image to Image task that made exactly one " +
            "image, used as the input instead of image_url.",
    ).optional(),
    ai_model: zSmartModel.optional(),
    ...generationFields,
    ...imageGenerationFields,
    target_polycount: z.number().int().min(100).max(300_000).describe(
        "Target face count: up to 300000 with a remesh (default 30000), " +
            "30000 with meshy-t2.5, 15000 with meshy-t2, 15000 quads or " +
            "30000 triangles with meshy-t3-preview.",
    ).optional(),
    auto_polycount: z.boolean().describe(
        "Let Meshy choose the face count from the image. Only with " +
            "meshy-t2.5, meshy-t3-preview or meshy-smart-topology-latest, " +
            "and without target_polycount.",
    ).optional(),
}).strict();
