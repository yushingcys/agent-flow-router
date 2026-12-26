import { z } from "zod";
import {
    zEnablePbr,
    zImageUrl,
    zMeshFormat,
    zModelUrl,
    zTaskId,
    zTexturePrompt,
    zTextureResolution,
    zThumbnailResolution,
} from "../../../schema/common.ts";

/** `POST /v2/retexture` body (v2 OpenAPI, 2026-12-25). `remove_lighting` is
 *  left out: every current texture model ignores it. */
export const zRetextureBody = z.object({
    input_task_id: zTaskId(
        "Finished task whose model to texture, such as Text to 3D, Image to " +
            "3D, Remesh or another Retexture, or the output.low_poly.id of " +
            "one. Send this or model_url.",
    ).optional(),
    model_url: zModelUrl("a GLB, glTF, OBJ, binary FBX or STL model")
        .optional(),
    texture_model: z.enum(["meshy-7", "meshy-n1", "meshy-6-lite"]).describe(
        "meshy-7: PBR maps, up to 8K, text or image guided. meshy-n1: clean " +
            "stylized 2K color from images only, up to 7999999 faces. " +
            "meshy-6-lite: 2K.",
    ),
    texture_prompt: zTexturePrompt.optional(),
    texture_image_url: zImageUrl("an image whose style the texture follows")
        .optional(),
    multiview_image_urls: z.array(zImageUrl("one view of the object")).min(1)
        .max(4).describe(
            "One to four references of the same object, main one first. Needs " +
                "meshy-7 or meshy-n1.",
        ).optional(),
    uv_mode: z.enum(["auto", "preserve", "regenerate"]).describe(
        "auto (Meshy's default) keeps usable UVs and makes new ones " +
            "otherwise, preserve always keeps them, regenerate always makes " +
            "new ones.",
    ).optional(),
    enable_pbr: zEnablePbr.optional(),
    texture_resolution: zTextureResolution.optional(),
    target_formats: z.array(zMeshFormat).min(1).describe(
        "Files to produce. Meshy defaults to glb only.",
    ).optional(),
    thumbnail_resolution: zThumbnailResolution.optional(),
}).strict();
