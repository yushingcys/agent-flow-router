import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { settleOnCost } from "../../schema/cost.ts";
import { zContextualizedEmbeddingsBody } from "./schema/inputs.ts";

/**
 * Perplexity POST /v1/contextualizedembeddings - the v1 chunk embeddings
 * that see their whole document, per input token
 * (https://docs.perplexity.ai/docs/getting-started/pricing, checked
 * 2026-12-25). The response's `usage.cost.total_cost` settles the bill.
 */
export default defineEndpoint({
    meta: {
        displayName: "Perplexity Contextualized Embeddings (v1)",
        summary: "Chunk embeddings that take the whole document into account.",
        description: "Embed the chunks of up to 512 documents so that each " +
            "vector carries the context of the document it came from, which " +
            "improves passage retrieval over embedding chunks alone. These " +
            "are the v1 models; for new indexes send chunked documents to " +
            "Perplexity Embeddings with a v2 model.",
        docsUrl:
            "https://docs.perplexity.ai/api-reference/contextualized-embeddings-post",
        categories: ["embeddings"],
        notes: [
            "At most 120,000 tokens per request and 32K per document.",
            "Perplexity is phasing out its v1 embedding models during 2027.",
        ],
    },
    request: { method: "POST", path: "/v1/contextualizedembeddings" },
    input: { schema: { body: zContextualizedEmbeddingsBody } },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                small_token: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.TOKEN,
                    label: "0.6b tokens",
                    description: "$0.008 per 1M tokens",
                    consumes: { credit: "default", amount: 0.000000008 },
                },
                large_token: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.TOKEN,
                    label: "4b tokens",
                    description: "$0.05 per 1M tokens",
                    consumes: { credit: "default", amount: 0.00000005 },
                },
            },
        },
        /** Bounded by the chunks' UTF-8 bytes and the 120,000-token limit. */
        estimate: ({ data }) => {
            const key = data.input.body.model === "pplx-embed-context-v1-4b"
                ? "large_token"
                : "small_token";
            let bytes = 0;
            for (const ch of JSON.stringify(data.input.body.input)) {
                const cp = ch.codePointAt(0) ?? 0;
                bytes += cp <= 0x7f
                    ? 1
                    : cp <= 0x7ff
                    ? 2
                    : cp <= 0xffff
                    ? 3
                    : 4;
            }
            return { counts: { [key]: Math.min(bytes, 120_000) } };
        },
        evidence: ({ data, utils }) => {
            const key = data.input.body.model === "pplx-embed-context-v1-4b"
                ? "large_token"
                : "small_token";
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
