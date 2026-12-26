import { z } from "zod";

/** Free-form text or structured JSON, wherever the vendor takes either. */
const zContent = z.union([
    z.string(),
    z.record(z.string(), z.unknown()),
    z.array(z.unknown()),
]);

const zQuestion = z.discriminatedUnion("type", [
    z.strictObject({
        type: z.literal("noul"),
        instructions: zContent.nullable().describe(
            "A yes/no question or a statement to check. Required unless " +
                "criteria is set.",
        ).optional(),
        criteria: z.strictObject({
            true: zContent.nullable().optional(),
            false: zContent.nullable().optional(),
        }).describe("What counts as yes and what counts as no.").optional(),
    }),
    z.strictObject({
        type: z.literal("choice"),
        instructions: zContent.nullable().optional(),
        criteria: z.record(z.string(), zContent.nullable()).describe(
            "1 to 255 option names, each mapped to when it applies, or null.",
        ),
    }),
    z.strictObject({
        type: z.literal("score"),
        instructions: zContent.nullable().optional(),
        criteria: z.array(zContent).min(1).max(10).describe(
            "Level descriptions in order; the index is the score, from 0.",
        ),
    }),
    z.strictObject({
        type: z.literal("locate"),
        instructions: z.string().min(1).describe(
            "What to find in state, such as `email address`.",
        ),
    }),
]);

/** Perplexity POST /v1/decisions request body (`DecisionsRequest`, OpenAPI
 *  mirror) minus `max_staleness`, which the vendor accepts and ignores.
 *  `-latest` aliases are left out: they can move to a model with another
 *  price. Optionality only (D25). */
export const zDecisionsBody = z.strictObject({
    model: z.enum([
        "pplx-decider-v1.3",
        "pplx-decider-flash-v1.3",
        "pplx-decider-v1.2",
        "guardian-1-decider",
    ]).describe(
        "pplx-decider-v1.3 for nuanced judgments ($0.02 per 1M input " +
            "tokens), pplx-decider-flash-v1.3 for high-volume clear-cut " +
            "ones ($0.01), guardian-1-decider for security detection. Only " +
            "the v1.3 models answer locate questions.",
    ).optional(),
    state: zContent.describe(
        "The content every question refers to: text, an object or an array. " +
            "Images go in as {type: 'image_url', image_url: {url: " +
            "'data:image/png;base64,...'}} parts at any depth (PNG, JPEG or " +
            "WebP; up to 8 except on flash). With web_grounding, a page URL " +
            "on its own is fetched and replaced by its text.",
    ),
    questions: z.record(z.string().min(1), zQuestion).describe(
        "Questions keyed by a name you choose; the answers use the same names.",
    ),
    mode: z.literal("web_grounding").describe(
        "Search the web for evidence before answering: one search per " +
            "question, at most 100 questions.",
    ).optional(),
});
