import { z } from "zod";
import { fluxFields, zAspectRatio } from "../../../schema/flux.ts";
import { zMediaUrl } from "../../../schema/media.ts";

/** `fal-ai/flux-pro/v1.1-ultra` input (queue OpenAPI, 2026-12-25). */
export const zFluxUltraBody = z.object({
    ...fluxFields,
    aspect_ratio: zAspectRatio.describe("fal defaults to 16:9.").optional(),
    raw: z.boolean().describe(
        "Less processed, more natural-looking images.",
    ).optional(),
    image_url: zMediaUrl("a reference image to start from").optional(),
    image_prompt_strength: z.number().min(0).max(1).describe(
        "How much the reference image counts. fal defaults to 0.1.",
    ).optional(),
}).strict();
