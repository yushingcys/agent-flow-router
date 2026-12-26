import { z } from "zod";
import { type FnUsage, Unit, UsageModelKind } from "@shared/core";
import {
    zDecimationMode,
    zEnablePbr,
    zImageUrl,
    zMeshFormat,
    zTexturePrompt,
    zTextureResolution,
    zThumbnailResolution,
    zTopology,
} from "./common.ts";

/**
 * What Text to 3D, Image to 3D and Multi-Image to 3D share: most of the body,
 * the rate card, and the one counting rule. `meshy-6` (retired 2027-01-28),
 * `model_type` (deprecated) and `remove_lighting` (ignored by every texture
 * model) are left out.
 */
export const STANDARD_MODELS = [
    "latest",
    "meshy-standard-latest",
    "meshy-7.5",
    "meshy-7.1",
    "meshy-6-lite",
] as const;

export const ALL_MODELS = [
    ...STANDARD_MODELS,
    "meshy-t2.5",
    "meshy-t2",
    "meshy-t3-preview",
    "meshy-smart-topology-latest",
] as const;

export const zSmartModel = z.enum(ALL_MODELS).describe(
    "Geometry model. latest (now Meshy 7.5), meshy-7.5 and meshy-7.1: dense, " +
        "detailed meshes. meshy-6-lite: cheapest drafts. meshy-t2.5 and " +
        "meshy-t2: clean low-poly triangle meshes at target_polycount " +
        "(meshy-t2.5 suits characters to rig). meshy-t3-preview and " +
        "meshy-smart-topology-latest: low-poly quads by default.",
);

/** Fields with the same meaning on all three endpoints. */
export const generationFields = {
    geometry_resolution: z.enum(["standard", "2k", "4k"]).describe(
        "Geometry detail. 2k and 4k need meshy-7.5, meshy-7.1 or latest " +
            "(multi-image 4k needs meshy-7.5 or latest) and cost 5 more " +
            "credits.",
    ).optional(),
    should_texture: z.boolean().describe(
        "true makes a textured model and requires texture_model; false makes " +
            "the untextured mesh only.",
    ).optional(),
    texture_model: z.enum(["meshy-7", "meshy-n1", "meshy-6-lite"]).describe(
        "Texture model, REQUIRED unless should_texture is false. meshy-7: PBR " +
            "maps, up to 8K, text or image guided. meshy-n1: clean stylized " +
            "2K color from reference images only. meshy-6-lite: 2K. The " +
            "choice does not change the price.",
    ).optional(),
    enable_pbr: zEnablePbr.optional(),
    texture_resolution: zTextureResolution.optional(),
    texture_prompt: zTexturePrompt.optional(),
    texture_image_url: zImageUrl("an image that guides the texture")
        .optional(),
    should_remesh: z.boolean().describe(
        "Remesh after generation. Meshy defaults to true for meshy-6-lite " +
            "and false otherwise. Ignored by the low-poly models.",
    ).optional(),
    topology: zTopology.describe(
        "Face type of the remeshed or low-poly model. Meshy defaults to quad " +
            "for meshy-t3-preview and meshy-smart-topology-latest, triangle " +
            "otherwise. meshy-t2.5 and meshy-t2 refuse quad.",
    ).optional(),
    decimation_mode: zDecimationMode.optional(),
    pose_mode: z.enum(["a-pose", "t-pose"]).describe(
        "Generate a character in this pose.",
    ).optional(),
    target_formats: z.array(zMeshFormat).min(1).describe(
        "Files to produce. Meshy defaults to glb only (Text to 3D: every " +
            "format but 3mf). Quads survive only in obj and fbx.",
    ).optional(),
    thumbnail_resolution: zThumbnailResolution.optional(),
    moderation: z.boolean().describe(
        "Screen the inputs for harmful content first; flagged input is a 400.",
    ).optional(),
    auto_size: z.boolean().describe(
        "Estimate the object's real-world height and scale the model to it.",
    ).optional(),
    origin_at: z.enum(["bottom", "center"]).describe(
        "Where the origin goes when auto_size is true. Meshy defaults to " +
            "bottom.",
    ).optional(),
    add_low_poly: z.boolean().describe(
        "Also make a low-poly version with a normal map, in " +
            "output.low_poly. Needs meshy-7.5 or latest, and texture_model " +
            "meshy-7 when textured. 10 more credits, refunded if Meshy " +
            "cannot make it.",
    ).optional(),
    low_poly_detail: z.enum(["high", "low"]).describe(
        "How many faces the low-poly version keeps. Needs add_low_poly. " +
            "Meshy defaults to low.",
    ).optional(),
    low_poly_target_formats: z.array(z.enum(["glb", "fbx", "usdz"])).min(1)
        .describe(
            "File formats of the low-poly version; glb is always included. " +
                "Needs add_low_poly.",
        ).optional(),
};

/** Image to 3D and Multi-Image to 3D only. */
export const imageGenerationFields = {
    save_pre_remeshed_model: z.boolean().describe(
        "Also keep the GLB from before the remesh. Needs should_remesh true.",
    ).optional(),
    image_enhancement: z.boolean().describe(
        "Clean up the input images first. Meshy defaults to true; false keeps " +
            "them exactly as they are.",
    ).optional(),
    multi_view_thumbnails: z.boolean().describe(
        "Also render front, right, back and left previews (about 5 seconds " +
            "more).",
    ).optional(),
};

const line = (label: string, amount: number, description: string) => ({
    kind: UsageModelKind.PER_UNIT,
    unit: Unit.RESULT,
    label,
    description,
    consumes: { credit: "default", amount },
});

/** Mesh price by model family, plus the texture and the surcharges. The sums
 *  reproduce every row of Meshy's 3D generation price table. */
export const generationModel = {
    kind: UsageModelKind.COMPOSITE,
    components: {
        mesh: line("mesh", 20, "Meshy 7.5 (latest) or 7.1 mesh"),
        mesh_t3: line("Smart Topology T3 mesh", 10, "Meshy T3 Preview mesh"),
        mesh_lite: line("light mesh", 5, "Meshy 6 Lite, T2 or T2.5 mesh"),
        texture: line("2K/4K texture", 10, "any texture model at 2K or 4K"),
        texture_8k: line("8K texture", 15, "Meshy 7 texture at 8K"),
        ultra_geometry: line("Ultra geometry", 5, "2k or 4k geometry detail"),
        low_poly: line("low-poly version", 10, "add_low_poly"),
    },
} as const;

/** Every price selector is in the request, so the estimate and the settled
 *  evidence are the same count. */
export const countGeneration = (
    { data }: {
        data: {
            input: {
                body: {
                    ai_model: string;
                    should_texture: boolean;
                    texture_resolution: string;
                    geometry_resolution: string;
                    add_low_poly?: boolean;
                };
            };
        };
    },
): FnUsage => {
    const body = data.input.body;
    const mesh = body.ai_model === "meshy-t3-preview" ||
            body.ai_model === "meshy-smart-topology-latest"
        ? "mesh_t3"
        : ["meshy-6-lite", "meshy-t2", "meshy-t2.5"].includes(body.ai_model)
        ? "mesh_lite"
        : "mesh";
    const counts: Record<string, number> = { [mesh]: 1 };
    if (body.should_texture) {
        counts[body.texture_resolution === "8k" ? "texture_8k" : "texture"] = 1;
    }
    if (body.geometry_resolution !== "standard") counts.ultra_geometry = 1;
    if (body.add_low_poly === true) counts.low_poly = 1;
    return { counts };
};
