import { z } from "zod";
import { zImageUrl, zMeshFormat } from "../../../schema/common.ts";

/** `POST /v2/relief` body (v2 OpenAPI, 2026-12-25). */
export const zReliefBody = z.object({
    image_url: zImageUrl("the photo to turn into a relief"),
    variant: z.enum(["high", "low"]).describe(
        "low (Meshy's default): shallow, for engraving, CNC and thin plaques. " +
            "high: deep, for 3D printing.",
    ).optional(),
    should_generate_model: z.boolean().describe(
        "false returns the depth map only, at the same price.",
    ).optional(),
    size_mm: z.number().min(20).max(250).describe(
        "Longer side of the relief in millimeters. Meshy defaults to 60.",
    ).optional(),
    carving_mode: z.enum(["emboss", "engrave"]).describe(
        "emboss (Meshy's default) raises near parts; engrave cuts them in.",
    ).optional(),
    carving_depth_mm: z.number().min(0).max(60).describe(
        "Carving depth. Meshy defaults to 6 for high and 3 for low.",
    ).optional(),
    remove_base: z.boolean().describe(
        "Cut the background away and build no base plate.",
    ).optional(),
    removal_threshold: z.number().min(0.01).max(1).describe(
        "Depth (0 to 1) below which remove_base cuts. Meshy defaults to 0.01.",
    ).optional(),
    base_thickness_mm: z.number().min(0).max(10).describe(
        "Base plate thickness, 0.1 to 10. Meshy defaults to 1. Omit with " +
            "remove_base.",
    ).optional(),
    bend_mode: z.enum(["off", "convex", "concave"]).describe(
        "Bend the relief outward or inward. Meshy defaults to off.",
    ).optional(),
    bend_axis: z.enum(["xz", "yz"]).describe(
        "Edges the bend curls: xz (Meshy's default) left and right, yz top " +
            "and bottom.",
    ).optional(),
    bend_angle: z.number().min(0).max(360).describe(
        "Arc of the bend in degrees. Meshy defaults to 60.",
    ).optional(),
    mesh_resolution: z.number().int().min(512).max(2048).describe(
        "Mesh points along the longer side. Meshy defaults to 1024 (a 40 to " +
            "50 MB GLB); 2048 is about 150 MB.",
    ).optional(),
    target_formats: z.array(zMeshFormat).min(1).describe(
        "Files to produce. Meshy defaults to glb only.",
    ).optional(),
    color_mapping: z.boolean().describe(
        "Color the model with the photo (not in stl or 3mf).",
    ).optional(),
}).strict();
