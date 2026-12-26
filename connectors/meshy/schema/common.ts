import { z } from "zod";

/** Fragments shared by several Meshy endpoints, read from the v2 OpenAPI
 *  (docs.meshy.ai/api/v2/openapi.json) on 2026-12-25. */

const HTTPS = /^https:\/\/\S+$/;

/** Meshy also takes data URIs; inline base64 would bloat the run record. */
export function zImageUrl(what: string) {
    return z.string().regex(HTTPS, "must be a public https:// URL").describe(
        `Public https:// URL of ${what}. JPEG, PNG or WebP, up to 20 MB and ` +
            "at least 32 pixels on each side.",
    );
}

export function zModelUrl(what: string) {
    return z.string().regex(HTTPS, "must be a public https:// URL").describe(
        `Public https:// URL of ${what}, up to 400 MB. Send this or ` +
            "input_task_id, not both.",
    );
}

/** A finished Meshy task, by the `id` its run returned. */
export function zTaskId(what: string) {
    return z.uuid().describe(what);
}

export const zThumbnailResolution = z
    .union([z.literal(512), z.literal(1024)])
    .describe("Side of the preview images in pixels. Meshy defaults to 512.");

const MESH_FORMATS = ["glb", "obj", "fbx", "stl", "usdz", "3mf"] as const;

export const zMeshFormat = z.enum(MESH_FORMATS);

/** Post-processing endpoints also write Blender files. */
export const zConvertFormat = z.enum([...MESH_FORMATS, "blend"]);

export const zTopology = z.enum(["triangle", "quad"]);

export const zDecimationMode = z
    .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
    .describe(
        "Adaptive face count from 1 (ultra) to 4 (low). Replaces " +
            "target_polycount when set.",
    );

export const zTexturePrompt = z.string().min(1).max(800).describe(
    "Text that guides the texture. Send one texture guide only (a prompt or " +
        "images). Not available with texture_model meshy-n1.",
);

export const zTextureResolution = z.enum(["2k", "4k", "8k"]).describe(
    "Base color texture size. 4k and 8k need texture_model meshy-7; 8k costs " +
        "5 more credits.",
);

export const zEnablePbr = z.boolean().describe(
    "Also make metallic, roughness and normal maps. Meshy defaults to false. " +
        "Not available with texture_model meshy-n1.",
);
