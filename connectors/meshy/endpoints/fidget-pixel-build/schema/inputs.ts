import { z } from "zod";
import { zPrototypeTaskId } from "../../../schema/creative-lab.ts";

export const zBuildBody = z.object({
    input_task_id: zPrototypeTaskId("Pixel Fidget"),
    options: z.object({
        shape: z.enum(["square", "hex"]).describe(
            "Footprint of each piece. Meshy defaults to square.",
        ).optional(),
        grid_size: z.union([z.literal(16), z.literal(32)]).describe(
            "Cells along each side. Meshy defaults to 32.",
        ).optional(),
        piece_size_mm: z.union([z.literal(6), z.literal(8), z.literal(10)])
            .describe(
                "Edge of each piece. Meshy defaults to 8. 10 is refused with " +
                    "hex.",
            ).optional(),
        color_count: z.number().int().min(1).max(8).describe(
            "Most colors in the palette. Meshy defaults to 8.",
        ).optional(),
        piece_height_mm: z.number().int().min(10).max(80).describe(
            "Height of each piece. Meshy defaults to 15.",
        ).optional(),
    }).strict().optional(),
}).strict();
