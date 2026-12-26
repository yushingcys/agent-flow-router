import { z } from "zod";
import { zPrototypeTaskId } from "../../../schema/creative-lab.ts";

export const zBuildBody = z.object({
    input_task_id: zPrototypeTaskId("Keycap"),
    candidate_id: z.string().min(1).describe(
        "The design to build, from the prototype result's candidate_ids.",
    ),
    options: z.object({
        head_size_mm: z.number().min(10).max(40).describe(
            "Longest side of the head. Meshy defaults to 23 and may shrink " +
                "values above about 32.9 to fit the base.",
        ).optional(),
        vertical_offset_mm: z.number().min(-5).max(5).describe(
            "Move the head up or down on the base. Meshy defaults to 0.",
        ).optional(),
    }).strict().optional(),
}).strict();
