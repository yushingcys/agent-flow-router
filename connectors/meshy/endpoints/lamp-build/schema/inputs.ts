import { z } from "zod";
import { zPrototypeTaskId } from "../../../schema/creative-lab.ts";

const zRotation = (axis: string) =>
    z.number().min(-360).max(360).describe(
        `Degrees to turn the model around the ${axis} axis first.`,
    ).optional();

export const zBuildBody = z.object({
    input_task_id: zPrototypeTaskId("Lamp"),
    options: z.object({
        diameter_mm: z.number().min(50).max(400).describe(
            "Largest dimension of the lampshade. Meshy defaults to 150.",
        ).optional(),
        thickness_mm: z.number().min(0).max(10).describe(
            "Wall thickness. Meshy defaults to 1.",
        ).optional(),
        cut_amount_percent: z.number().min(1).max(100).describe(
            "Share of the height cut flat at the bottom. Meshy defaults to 1.",
        ).optional(),
        light_source_preset: z.enum(["bambu_mh001_60mm", "none"]).describe(
            "bambu_mh001_60mm (Meshy's default) opens the bottom and adds a " +
                "60 mm fixture base; none makes one sealed lampshade.",
        ).optional(),
        fixture_offset_x_mm: z.number().min(-80).max(80).describe(
            "Move the fixture hole along X.",
        ).optional(),
        fixture_offset_z_mm: z.number().min(-80).max(80).describe(
            "Move the fixture hole along Z (depth).",
        ).optional(),
        rotate_x_deg: zRotation("X"),
        rotate_y_deg: zRotation("Y"),
        rotate_z_deg: zRotation("Z"),
        include_result_json: z.boolean().describe(
            "Add a result.json to the zip bundle.",
        ).optional(),
    }).strict().optional(),
    output: z.object({
        format: z.enum(["stl", "zip"]).describe(
            "stl (Meshy's default): separate STL files. zip: one bundle.",
        ),
    }).strict().optional(),
}).strict();
