import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { settleOnCost } from "../../schema/cost.ts";
import { zEmbeddingsBody } from "./schema/inputs.ts";

/**
 * Perplexity POST /v1/embeddings - vectors for texts, pre-chunked documents
 * or images, per input token at the model's text or image rate
 * (https://docs.perplexity.ai/docs/getting-started/pricing, checked
 * 2026-12-25). The response's `usage.cost.total_cost` settles the bill.
 */
export default defineEndpoint({
    meta: {
        displayName: "Perplexity Embeddings",
        summary: "Embeddings for texts, chunked documents and images.",
        description: "Turn texts, documents or images into vectors for " +
            "semantic search, clustering and RAG. The v2 models put text and " +
            "images in one space, so a text query finds photos and document " +
            "screenshots, and embed a document's chunks with the whole " +
            "document as context. Vectors come back base64-encoded as int8 " +
            "or packed bits.",
        docsUrl: "https://docs.perplexity.ai/api-reference/embeddings-post",
        categories: ["embeddings"],
        notes: [
            "The v2 models require input_type; the v1 models take only a " +
            "string or an array of strings.",
            "At most 120,000 tokens per request and 32K per text or document.",
            "Billed per input token at the model's rate; image tokens cost " +
            "more ($0.40 per 1M on v2 0.6b, $0.42 on v2 9b). The hold on " +
            "images is the 120,000-token request limit.",
        ],
    },
    request: { method: "POST", path: "/v1/embeddings" },
    input: { schema: { body: zEmbeddingsBody } },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                v2_small_text: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.TOKEN,
                    label: "v2 0.6b text tokens",
                    description: "$0.02 per 1M text tokens",
                    consumes: { credit: "default", amount: 0.00000002 },
                },
                v2_small_image: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.TOKEN,
                    label: "v2 0.6b image tokens",
                    description: "$0.40 per 1M image tokens",
                    consumes: { credit: "default", amount: 0.0000004 },
                },
                v2_large_text: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.TOKEN,
                    label: "v2 9b text tokens",
                    description: "$0.12 per 1M text tokens",
                    consumes: { credit: "default", amount: 0.00000012 },
                },
                v2_large_image: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.TOKEN,
                    label: "v2 9b image tokens",
                    description: "$0.42 per 1M image tokens",
                    consumes: { credit: "default", amount: 0.00000042 },
                },
                v1_small_text: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.TOKEN,
                    label: "v1 0.6b text tokens",
                    description: "$0.004 per 1M text tokens",
                    consumes: { credit: "default", amount: 0.000000004 },
                },
                v1_large_text: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.TOKEN,
                    label: "v1 4b text tokens",
                    description: "$0.03 per 1M text tokens",
                    consumes: { credit: "default", amount: 0.00000003 },
                },
            },
        },
        /** Text is bounded by its UTF-8 bytes (a token spans at least one),
         *  and any request by the vendor's 120,000-token limit; image tokens
         *  are not published, so images hold that limit. */
        estimate: ({ data }) => {
            const input = data.input.body.input;
            const image = Array.isArray(input) &&
                input.some((i) => typeof i === "object" && !Array.isArray(i));
            const key = data.input.body.model === "pplx-embed-v1-0.6b"
                ? "v1_small_text"
                : data.input.body.model === "pplx-embed-v1-4b"
                ? "v1_large_text"
                : data.input.body.model === "pplx-embed-v2-context-9b"
                ? (image ? "v2_large_image" : "v2_large_text")
                : (image ? "v2_small_image" : "v2_small_text");
            let bytes = 0;
            for (const ch of image ? "" : JSON.stringify(input)) {
                const cp = ch.codePointAt(0) ?? 0;
                bytes += cp <= 0x7f
                    ? 1
                    : cp <= 0x7ff
                    ? 2
                    : cp <= 0xffff
                    ? 3
                    : 4;
            }
            return {
                counts: { [key]: image ? 120_000 : Math.min(bytes, 120_000) },
            };
        },
        evidence: ({ data, utils }) => {
            const input = data.input.body.input;
            const image = Array.isArray(input) &&
                input.some((i) => typeof i === "object" && !Array.isArray(i));
            const key = data.input.body.model === "pplx-embed-v1-0.6b"
                ? "v1_small_text"
                : data.input.body.model === "pplx-embed-v1-4b"
                ? "v1_large_text"
                : data.input.body.model === "pplx-embed-v2-context-9b"
                ? (image ? "v2_large_image" : "v2_large_text")
                : (image ? "v2_small_image" : "v2_small_text");
            return {
                counts: {
                    [key]: utils.json.optionalNum(
                        data.output,
                        "$.usage.total_tokens",
                    ) ?? 0,
                },
            };
        },
        consolidate: settleOnCost,
    },
});
