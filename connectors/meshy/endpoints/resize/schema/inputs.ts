import { z } from "zod";
import { zModelUrl, zTaskId } from "../../../schema/common.ts";

/** `POST /v2/resize` body (v2 OpenAPI, 2026-12-25). */
export const zResizeBody = z.object({
    input_task_id: zTaskId(
        "Finished task whose model to resize. Send this or model_url.",
    ).optional(),
    model_url: zModelUrl("a GLB, glTF, OBJ, binary FBX or STL model")
        .optional(),
    resize_height: z.number().positive().describe(
        "New height in METERS (100 mm is 0.1).",
    ).optional(),
    resize_longest_side: z.number().positive().describe(
        "New length of the longest side in METERS.",
    ).optional(),
    auto_size: z.boolean().describe(
        "Estimate the object's real-world height and scale to it.",
    ).optional(),
    origin_at: z.enum(["bottom", "center"]).describe(
        "Where the origin goes. Alone, it moves the origin and keeps the size.",
    ).optional(),
}).strict();
