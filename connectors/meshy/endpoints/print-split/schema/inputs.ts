import { z } from "zod";
import { zConvertFormat, zTaskId } from "../../../schema/common.ts";

/** `POST /v2/print/split` body (v2 OpenAPI, 2026-12-25). */
export const zPrintSplitBody = z.object({
    input_task_id: zTaskId(
        "Finished Meshy generation to split, or a Retexture, Remesh, Convert " +
            "or Resize of one. Smart Topology and uploaded models are refused.",
    ),
    mode: z.enum(["auto", "by_parts", "by_color"]).describe(
        "auto (Meshy's default) chooses the cuts; by_parts cuts into the " +
            "parts named in prompt; by_color cuts along the color regions " +
            "named in prompt and needs an image-made model.",
    ).optional(),
    prompt: z.string().max(600).describe(
        "One to ten parts, such as: head, torso, legs. Required for by_parts " +
            "and by_color.",
    ).optional(),
    target_formats: z.array(zConvertFormat).min(1).describe(
        "Formats to export besides glb. 3mf keeps each part separate; stl " +
            "fuses them.",
    ).optional(),
    layout: z.enum(["assembled", "on_plate"]).describe(
        "assembled (Meshy's default) keeps the parts in place; on_plate lays " +
            "them flat, ready to slice.",
    ).optional(),
    keep_texture: z.boolean().describe(
        "Keep the model's texture on the parts. Takes about twice as long at " +
            "the same price.",
    ).optional(),
    connectors: z.boolean().describe(
        "Add mortise-and-tenon connectors at each cut.",
    ).optional(),
    connector_type: z.enum(["cube", "cylinder"]).describe(
        "Connector shape. Meshy defaults to cube.",
    ).optional(),
    connector_size: z.number().min(0.1).max(0.8).describe(
        "Connector size as a fraction of the cut face. Meshy defaults to 0.5.",
    ).optional(),
    connector_height: z.number().min(0.1).max(0.8).describe(
        "How far connectors stick out, in model units. Meshy defaults to 0.1.",
    ).optional(),
}).strict();
