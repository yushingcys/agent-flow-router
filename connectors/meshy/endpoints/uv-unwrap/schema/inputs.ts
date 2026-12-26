import { z } from "zod";
import { zModelUrl, zTaskId } from "../../../schema/common.ts";

/** `POST /v2/uv-unwrap` body (v2 OpenAPI, 2026-12-25). */
export const zUvUnwrapBody = z.object({
    input_task_id: zTaskId(
        "Finished task whose model to unwrap. Meshy T3 Preview quad models " +
            "are refused. Send this or model_url.",
    ).optional(),
    model_url: zModelUrl("a GLB model (the path must end in .glb)").optional(),
}).strict();
