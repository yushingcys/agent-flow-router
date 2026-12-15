import { z } from "zod";
import { zBinaryPart } from "@shared/core";

/**
 * Nuwa `POST /api/v1/face-search` multipart fields (gateway.nuwa.world/openapi.json).
 */
export const zFaceSearchBody = z
    .object({
        image: zBinaryPart.describe(
            "Image file containing a face to search as { base64, contentType?, filename? } " +
                "(JPEG, PNG, or WebP, max 10 MB).",
        ),
    })
    .strict();
