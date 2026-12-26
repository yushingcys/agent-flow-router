import { z } from "zod";
import { zImageUrl, zTaskId } from "./common.ts";

/**
 * Creative Lab (docs.meshy.ai/api/creative-lab-*, 2026-12-25): a prototype
 * task draws a concept image from a photo, then a build task turns that
 * prototype into printable files. `name` only labels the task in the Meshy
 * dashboard, so it is left out.
 */
const zPrototypeRemoveBackground = z.boolean().describe(
    "Return the prototype image with a transparent background. Meshy " +
        "defaults to false.",
);

export const zPrototypeBody = z.object({
    image_url: zImageUrl("the photo to work from"),
    remove_background: zPrototypeRemoveBackground.optional(),
}).strict();

export function zPrototypeTaskId(product: string) {
    return zTaskId(
        `Finished ${product} prototype task. Any other task is a 404.`,
    );
}

/** Keychain and fridge magnet builds take the same relief settings; only
 *  Meshy's defaults differ. */
export function reliefBuildBody(
    product: string,
    defaults: {
        shape: string;
        size: number;
        height: number;
        base: number;
    },
) {
    return z.object({
        input_task_id: zPrototypeTaskId(product),
        options: z.object({
            badge_shape: z.enum([
                "circle",
                "rounded-rect",
                "hexagon",
                "shield",
                "star",
            ]).describe(
                "Outline used when it is not traced from the subject. Meshy " +
                    `defaults to ${defaults.shape}.`,
            ).optional(),
            size_mm: z.number().min(0).max(400).describe(
                "Edge of the bounding square in millimeters. Meshy defaults " +
                    `to ${defaults.size}.`,
            ).optional(),
            relief_height_mm: z.number().min(0).max(20).describe(
                "Highest point of the relief above the base. Meshy defaults " +
                    `to ${defaults.height}.`,
            ).optional(),
            relief_offset_mm: z.number().min(0).max(20).describe(
                "Lower the relief by this much. Meshy defaults to 0.",
            ).optional(),
            base_thickness_mm: z.number().min(0).max(20).describe(
                "Base plate thickness. Meshy defaults to " +
                    `${defaults.base}.`,
            ).optional(),
            has_closed_back: z.boolean().describe(
                "Close the back. Meshy defaults to true.",
            ).optional(),
            relief_curve: z.enum(["linear", "gamma", "s-curve"]).describe(
                "Curve from depth to height. Meshy defaults to linear.",
            ).optional(),
            curve_param: z.number().min(0).max(10).describe(
                "Strength of a gamma or s-curve. Meshy defaults to 1.",
            ).optional(),
            invert_depth: z.boolean().describe(
                "Make darker areas higher.",
            ).optional(),
            smoothing: z.number().min(0).max(10).describe(
                "Depth map smoothing. Meshy defaults to 0.24.",
            ).optional(),
            relief_scale: z.number().min(0).max(10).describe(
                "Zoom of the relief inside the outline. Meshy defaults to 1.",
            ).optional(),
            depth_threshold: z.number().min(0).max(1).describe(
                "Depth below this becomes zero. Meshy defaults to 0.1.",
            ).optional(),
            remove_background: z.boolean().describe(
                "Trace the outline from the subject (Meshy's default, true) " +
                    "instead of using badge_shape.",
            ).optional(),
            export_resolution: z.number().int().min(64).max(512).describe(
                "Mesh resolution. Meshy defaults to 512.",
            ).optional(),
        }).strict().optional(),
        output: z.object({
            format: z.enum(["glb", "obj", "zip"]).describe(
                "glb (Meshy's default), obj (a zip with its material and " +
                    "texture) or zip (every file).",
            ),
        }).strict().optional(),
    }).strict();
}
