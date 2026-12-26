import { z } from "zod";
import { zPrototypeTaskId } from "../../../schema/creative-lab.ts";

export const zBuildBody = z.object({
    input_task_id: zPrototypeTaskId("Brick Figure"),
}).strict();
