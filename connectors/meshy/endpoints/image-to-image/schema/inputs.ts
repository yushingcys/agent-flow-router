import { z } from "zod";
import { zImageUrl, zTaskId } from "../../../schema/common.ts";
import { imageFields } from "../../../schema/images.ts";

/** `POST /v2/image-to-image` body (v2 OpenAPI, 2026-12-25). */
export const zImageToImageBody = z.object({
    reference_image_urls: z.array(zImageUrl("a reference image")).min(1).max(5)
        .describe("One to five images to work from, used in order.")
        .optional(),
    input_task_id: zTaskId(
        "Finished Text to Image or Image to Image task whose images become " +
            "the references, instead of reference_image_urls.",
    ).optional(),
    ...imageFields,
}).strict();
