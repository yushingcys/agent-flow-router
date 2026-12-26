import { z } from "zod";
import { zTaskId } from "../../../schema/common.ts";

/** `POST /v2/rigging/check` body (v2 OpenAPI, 2026-12-25). */
export const zRiggingCheckBody = z.object({
    input_task_id: zTaskId(
        "Finished task whose model to check, such as Text to 3D, Image to 3D, " +
            "Remesh or Retexture. It needs a preview image.",
    ),
}).strict();
