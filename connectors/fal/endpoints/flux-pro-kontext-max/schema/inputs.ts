import { z } from "zod";
import { kontextFields, zAspectRatio } from "../../../schema/flux.ts";
import { zMediaUrl } from "../../../schema/media.ts";

/** `fal-ai/flux-pro/kontext/max` input (queue OpenAPI, 2026-12-25). */
export const zKontextMaxBody = z.object({
    ...kontextFields,
    image_url: zMediaUrl("the image to edit"),
    aspect_ratio: zAspectRatio.describe(
        "Omit to follow the source image.",
    ).optional(),
}).strict();
