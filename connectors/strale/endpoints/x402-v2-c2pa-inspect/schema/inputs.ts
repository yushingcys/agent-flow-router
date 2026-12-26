import { z } from "zod";

/** Strale `c2pa-inspect` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    url: z.string().describe(
        "HTTP(S) URL of an image (JPEG, PNG, WebP, AVIF, HEIF, TIFF, DNG) to inspect for C2PA manifests",
    ),
});
