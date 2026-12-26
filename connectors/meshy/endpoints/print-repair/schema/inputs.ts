import { z } from "zod";
import {
    zModelUrl,
    zTaskId,
    zThumbnailResolution,
} from "../../../schema/common.ts";
import { printFields } from "../../../schema/print.ts";

/** `POST /v2/print/repair` body (v2 OpenAPI, 2026-12-25). */
export const zPrintRepairBody = z.object({
    input_task_id: zTaskId(
        "Finished task to repair. An Analyze Printability task works too and " +
            "lends its printer and size. Send this or model_url.",
    ).optional(),
    model_url: zModelUrl("a GLB, STL, OBJ, FBX or glTF model").optional(),
    ...printFields,
    thumbnail_resolution: zThumbnailResolution.optional(),
}).strict();
