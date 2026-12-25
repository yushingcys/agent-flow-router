import { z } from "zod";
import { kontextFields, zAspectRatio } from "../../../schema/flux.ts";
import { zMediaUrl } from "../../../schema/media.ts";

/** `fal-ai/flux-pro/kontext/max/multi` input (queue OpenAPI, 2026-12-25). */
export const zKontextMaxMultiBody = z.object({
    ...kontextFields,
    image_urls: z.array(zMediaUrl("a source image")).min(1).describe(
        "Images to combine or edit together.",
    ),
    aspect_ratio: zAspectRatio.describe(
        "Omit to follow the source image.",
    ).optional(),
}).strict();
