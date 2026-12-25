import { z } from "zod";

/** Strale `image-resize` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    base64: z.string().optional(),
    fit: z.enum(["cover", "contain", "fill", "inside", "outside"]).describe(
        "cover, contain, fill, inside, outside",
    ).optional(),
    format: z.enum(["png", "jpeg", "webp"]).describe("png, jpeg, or webp")
        .optional(),
    image_url: z.string().optional(),
    quality: z.number().int().min(1).max(100).optional(),
    target_height: z.number().int().optional(),
    target_width: z.number().int().optional(),
});
