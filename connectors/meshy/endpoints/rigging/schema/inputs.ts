import { z } from "zod";
import { zModelUrl, zTaskId } from "../../../schema/common.ts";

/** `POST /v2/rigging` body (v2 OpenAPI, 2026-12-25). */
export const zRiggingBody = z.object({
    input_task_id: zTaskId(
        "Finished task whose character to rig, at most 380000 triangles. Send " +
            "this or model_url.",
    ).optional(),
    model_url: zModelUrl(
        "a GLB character facing +Z, at most 380000 triangles (the path must " +
            "end in .glb)",
    ).optional(),
    animation_type: z.enum(["biped", "quadruped"]).describe(
        "biped (a humanoid, Meshy's default) or quadruped (a four-legged " +
            "animal).",
    ).optional(),
    height_meters: z.number().min(0).describe(
        "Scale the rigged character to this height. Omitted or 0 keeps its " +
            "size.",
    ).optional(),
    skeleton_template: z.enum([
        "meshyrig",
        "mixamo",
        "ue5_mannequin",
        "max_biped",
        "unity_humanoid",
        "maya_human_ik",
        "blender_rigify_basic_human",
        "cc5_hd_neutral_base",
        "daz_genesis9",
    ]).describe(
        "Skeleton for a biped rig. Meshy defaults to mixamo. Refused with " +
            "quadruped.",
    ).optional(),
    include_fingers: z.boolean().describe(
        "Add finger bones. Refused with quadruped or a quad mesh.",
    ).optional(),
}).strict();
