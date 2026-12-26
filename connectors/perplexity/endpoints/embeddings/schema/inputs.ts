import { z } from "zod";

const zTextInput = z.string().min(1);

/** Perplexity POST /v1/embeddings request body (`EmbeddingsRequest`, OpenAPI
 *  mirror). Optionality only (D25). */
export const zEmbeddingsBody = z.strictObject({
    model: z.enum([
        "pplx-embed-v2-context-0.6b",
        "pplx-embed-v2-context-9b",
        "pplx-embed-v1-0.6b",
        "pplx-embed-v1-4b",
    ]).describe(
        "pplx-embed-v2-context-0.6b ($0.02 per 1M text tokens) is the " +
            "place to start; pplx-embed-v2-context-9b ($0.12) is stronger. " +
            "The v1 models ($0.004 and $0.03) take text only and are being " +
            "phased out during 2027.",
    ),
    input: z.union([
        zTextInput,
        z.array(zTextInput).min(1).max(512),
        z.array(z.array(zTextInput).min(1)).min(1).max(512),
        z.array(z.strictObject({
            type: z.literal("image"),
            image: z.string().regex(
                /^data:image\/(jpeg|png|webp);base64,/,
                "must be a base64 data URI",
            ).describe(
                "JPEG, PNG or WebP as data:image/png;base64,...",
            ),
        })).min(1).max(96),
    ]).describe(
        "A text, up to 512 texts, up to 512 pre-chunked documents (arrays of " +
            "chunks, v2 only), or up to 96 images (v2 only, 20 MB of base64 " +
            "in all). Text or images, never both.",
    ),
    input_type: z.enum(["query", "document"]).describe(
        "Required for the v2 models: query for search queries, document for " +
            "content you index (chunked documents and images included).",
    ).optional(),
    num_chunks: z.union([
        z.literal(1),
        z.literal(2),
        z.literal(4),
        z.literal(8),
        z.literal(16),
        z.literal(32),
    ]).describe(
        "Images only: horizontal regions per image, one embedding each. " +
            "Defaults to 1.",
    ).optional(),
    dimensions: z.number().int().min(128).max(2560).describe(
        "Output dimensions. v2 0.6b: 1024. v2 9b: 1024 or 2048. v1: " +
            "multiples of 8 from 128 to 1024 (0.6b) or 2560 (4b). Defaults " +
            "to the model's full size.",
    ).optional(),
    encoding_format: z.enum(["base64_int8", "base64_binary"]).describe(
        "base64_int8 (default): signed int8 values. base64_binary: packed " +
            "bits, one per dimension.",
    ).optional(),
});
