import { z } from "zod";
import {
    zConvertFormat,
    zDecimationMode,
    zModelUrl,
    zTaskId,
    zThumbnailResolution,
    zTopology,
} from "../../../schema/common.ts";

/** `POST /v2/remesh` body (v2 OpenAPI, 2026-12-25). */
export const zRemeshBody = z.object({
    input_task_id: zTaskId(
        "Finished task whose model to remesh. Meshy T3 Preview models are " +
            "refused. Send this or model_url.",
    ).optional(),
    model_url: zModelUrl("a GLB, glTF, OBJ, binary FBX or STL model")
        .optional(),
    topology: zTopology.describe(
        "Face type of the new mesh. Meshy defaults to triangle. Quads survive " +
            "only in obj and fbx files.",
    ).optional(),
    target_polycount: z.number().int().min(100).max(300_000).describe(
        "Face count to aim for. Meshy defaults to 30000.",
    ).optional(),
    decimation_mode: zDecimationMode.optional(),
    target_formats: z.array(zConvertFormat).min(1).describe(
        "Files to produce. Meshy defaults to glb only.",
    ).optional(),
    thumbnail_resolution: zThumbnailResolution.optional(),
}).strict();
