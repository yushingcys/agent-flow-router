import { z } from "zod";
import { kontextFields, zAspectRatio } from "../../../schema/flux.ts";

/** `fal-ai/flux-pro/kontext/max/text-to-image` input (queue OpenAPI, 2026-12-25). */
export const zKontextMaxTextBody = z.object({
    ...kontextFields,
    aspect_ratio: zAspectRatio.describe("fal defaults to 1:1.").optional(),
}).strict();
