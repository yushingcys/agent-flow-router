import { z } from "zod";
import { zImageUrl, zTaskId } from "../../../schema/common.ts";
import {
    generationFields,
    imageGenerationFields,
    STANDARD_MODELS,
} from "../../../schema/generation.ts";

/** `POST /v2/multi-image-to-3d` body (v2 OpenAPI, 2026-12-25). No Smart
 *  Topology models and no Meshy 6 Lite texturing here. */
export const zMultiImageTo3dBody = z.object({
    image_urls: z.array(zImageUrl("one view of the object")).min(1).max(4)
        .describe(
            "One to four images of the SAME object, front view first. With " +
                "meshy-7.5 or latest the others can include top and bottom.",
        ).optional(),
    input_task_id: zTaskId(
        "Finished Text to Image or Image to Image task (multi-view included) " +
            "whose images are used instead of image_urls.",
    ).optional(),
    ai_model: z.enum(STANDARD_MODELS).describe(
        "Geometry model. latest is Meshy 7.5; meshy-6-lite is the cheapest.",
    ).optional(),
    ...generationFields,
    texture_model: z.enum(["meshy-7", "meshy-n1"]).describe(
        "Texture model, REQUIRED unless should_texture is false. meshy-7: PBR " +
            "maps, up to 8K, text or image guided. meshy-n1: clean stylized " +
            "2K color from reference images only.",
    ).optional(),
    ...imageGenerationFields,
    texture_image_urls: z.array(zImageUrl("a view that guides the texture"))
        .min(1).max(4).describe(
            "One to four views that guide the texture, main reference first. " +
                "Not with texture_prompt or texture_image_url.",
        ).optional(),
    target_polycount: z.number().int().min(100).max(300_000).describe(
        "Face count to aim for when remeshing. Meshy defaults to 30000.",
    ).optional(),
}).strict();
