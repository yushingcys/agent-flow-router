import { z } from "zod";
import { zModelUrl, zTaskId } from "../../../schema/common.ts";

/** `POST /v2/print/multi-color` body (v2 OpenAPI, 2026-12-25). */
export const zPrintMultiColorBody = z.object({
    input_task_id: zTaskId(
        "Finished textured task to print, at most 8000000 faces. Send this or " +
            "model_url.",
    ).optional(),
    model_url: zModelUrl("a .glb or binary .fbx model").optional(),
    max_colors: z.number().int().min(1).max(16).describe(
        "Most colors in the print. Meshy defaults to 4.",
    ).optional(),
    style: z.enum(["realistic", "cartoon"]).describe(
        "realistic (Meshy's default) samples fine texture detail; cartoon " +
            "makes flat color regions and a smaller file.",
    ).optional(),
    max_depth: z.number().int().min(3).max(6).describe(
        "Color detail for realistic, 3 to 6. Meshy defaults to 4.",
    ).optional(),
    printer_brand: z.enum([
        "bambu",
        "anycubic",
        "creality",
        "flashforge",
        "snapmaker",
        "elegoo",
        "prusa",
        "qidi",
        "ankermake",
    ]).describe("Slicer preset saved in the 3MF. Meshy defaults to bambu.")
        .optional(),
}).strict();
