import { z } from "zod";
import { imageFields } from "../../../schema/images.ts";

/** `POST /v2/text-to-image` body (v2 OpenAPI, 2026-12-25). */
export const zTextToImageBody = z.object({
    ...imageFields,
    pose_mode: z.enum(["a-pose", "t-pose"]).describe(
        "Draw a character standing in this pose. Nano Banana models then " +
            "always return 3:4.",
    ).optional(),
}).strict();
