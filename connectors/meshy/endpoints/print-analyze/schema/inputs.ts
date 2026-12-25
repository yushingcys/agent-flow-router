import { z } from "zod";
import { zModelUrl, zTaskId } from "../../../schema/common.ts";
import { printFields } from "../../../schema/print.ts";

/** `POST /v2/print/analyze` body (v2 OpenAPI, 2026-12-25). */
export const zPrintAnalyzeBody = z.object({
    input_task_id: zTaskId(
        "Finished generation, Retexture, Remesh or Repair task to check. " +
            "Convert and Resize tasks are refused. Send this or model_url.",
    ).optional(),
    model_url: zModelUrl("a GLB, STL, OBJ, FBX or glTF model").optional(),
    ...printFields,
}).strict();
