import { z } from "zod";
import { generationFields, zSmartModel } from "../../../schema/generation.ts";

/**
 * `POST /v2/text-to-3d` body, one-call form. `mode` (preview / refine) and
 * `preview_task_id` are left out: Meshy deprecated them and stops serving
 * them on 2027-03-15. The same two steps are should_texture false here, then
 * Retexture on the task id, at the same price.
 */
export const zTextTo3dBody = z.object({
    prompt: z.string().min(1).max(800).describe("What to make."),
    ai_model: zSmartModel.optional(),
    ...generationFields,
    target_polycount: z.number().int().min(100).max(300_000).describe(
        "Target face count: up to 300000 with a remesh (default 30000), " +
            "30000 with meshy-t2.5, 15000 with meshy-t2, 15000 quads or " +
            "30000 triangles with meshy-t3-preview.",
    ).optional(),
    alpha_thumbnail: z.boolean().describe(
        "Also render a preview with a transparent background.",
    ).optional(),
}).strict();
