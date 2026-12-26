import { z } from "zod";
import { genjutsuFields, zReferenceImages } from "../../../schema/genjutsu.ts";

/** `POST /higgsfield/genjutsu/motion-transfer/v1.0` body (2026-12-25). */
export const zGenjutsuBody = z.object({
    ...genjutsuFields,
    image_urls: zReferenceImages.describe(
        "One to eight reference images of what to put in the video.",
    ),
}).strict();
