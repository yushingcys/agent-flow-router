import { z } from "zod";
import { zImageUrl, zModelUrl, zTaskId } from "../../../schema/common.ts";

/** `POST /v2/model-edit` body (v2 OpenAPI, 2026-12-25). */
export const zModelEditBody = z.object({
    input_task_id: zTaskId(
        "Finished UNTEXTURED task to edit: Image or Multi-Image to 3D made " +
            "with should_texture false on a Meshy 7 model, an untextured " +
            "Remesh of one, Repair Printability, or an earlier Model Edit. " +
            "Text to 3D tasks are refused. Send this or model_url.",
    ).optional(),
    model_url: zModelUrl(
        "an untextured, watertight GLB of at most 4000000 faces (the path " +
            "must end in .glb)",
    ).optional(),
    prompt: z.string().min(1).max(600).describe(
        "The change of SHAPE to make, in one sentence. For color or material, " +
            "use Retexture.",
    ),
    selection_face_indices: z.array(z.number().int().min(0)).min(1)
        .max(500_000).describe(
            "Triangle indices of the GLB to edit. Omit to let any part " +
                "change.",
        ).optional(),
    reference_image_urls: z.array(zImageUrl("what the change should look like"))
        .max(5).describe("Up to five reference images.").optional(),
}).strict();
