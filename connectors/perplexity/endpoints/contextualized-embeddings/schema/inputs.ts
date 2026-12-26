import { z } from "zod";

/** Perplexity POST /v1/contextualizedembeddings request body
 *  (`ContextualizedEmbeddingsRequest`, OpenAPI mirror). Optionality only
 *  (D25). */
export const zContextualizedEmbeddingsBody = z.strictObject({
    model: z.enum(["pplx-embed-context-v1-0.6b", "pplx-embed-context-v1-4b"])
        .describe(
            "pplx-embed-context-v1-0.6b ($0.008 per 1M tokens) or " +
                "pplx-embed-context-v1-4b ($0.05).",
        ),
    input: z.array(z.array(z.string().min(1)).min(1)).min(1).max(512)
        .describe(
            "One inner array per document, holding its chunks in order. Up " +
                "to 512 documents and 16,000 chunks in all.",
        ),
    dimensions: z.number().int().min(128).max(2560).describe(
        "Output dimensions, 128 to 1024 (0.6b) or 2560 (4b). Defaults to " +
            "the full size.",
    ).optional(),
    encoding_format: z.enum(["base64_int8", "base64_binary"]).describe(
        "base64_int8 (default): signed int8 values. base64_binary: packed " +
            "bits, one per dimension.",
    ).optional(),
});
