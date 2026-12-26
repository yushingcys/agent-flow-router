import { z } from "zod";
import { zTaskId } from "../../../schema/common.ts";

const zActionId = z.number().int().min(0).max(32_767);

/** `POST /v2/animations` body (v2 OpenAPI, 2026-12-25). */
export const zAnimationsBody = z.object({
    rig_task_id: zTaskId("Finished Rigging task to animate."),
    action_id: zActionId.describe(
        "One library animation, by the action_id the animation library lists. " +
            "Its rig_type must match the rig.",
    ).optional(),
    action_ids: z.array(zActionId).min(1).max(10).describe(
        "Library animations to join into one file, in order, no repeats. Each " +
            "one is charged.",
    ).optional(),
    motion_task_id: zTaskId(
        "Finished Text to Motion or Video to Motion task whose clip to play. " +
            "Biped rigs only.",
    ).optional(),
    post_process: z.object({
        operation_type: z.enum(["change_fps", "fbx2usdz", "extract_armature"])
            .describe("The extra file to make from the animation's FBX."),
        fps: z.union([
            z.literal(24),
            z.literal(25),
            z.literal(30),
            z.literal(60),
        ]).describe("Frame rate for change_fps. Meshy defaults to 30.")
            .optional(),
    }).strict().optional(),
}).strict();
