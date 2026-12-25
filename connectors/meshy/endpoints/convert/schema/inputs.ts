import { z } from "zod";
import { zConvertFormat, zModelUrl, zTaskId } from "../../../schema/common.ts";

/** `POST /v2/convert` body (v2 OpenAPI, 2026-12-25). */
export const zConvertBody = z.object({
    input_task_id: zTaskId(
        "Finished task whose model to convert, or the output.low_poly.id of " +
            "one. Keeps the exact position. Send this or model_url.",
    ).optional(),
    model_url: zModelUrl("a GLB, glTF, OBJ, binary FBX or STL model")
        .optional(),
    target_formats: z.array(zConvertFormat).min(1).describe(
        "Formats to produce. STL and 3MF files of Meshy-generated models are " +
            "scaled to at most 150 mm; resize first to keep a real size.",
    ),
}).strict();
