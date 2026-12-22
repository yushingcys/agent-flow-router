import { z } from "zod";

const zQuestion = z.union([
    z.looseObject({
        type: z.literal("noul"),
        instructions: z.string().min(1).describe(
            "Condition whose probability of being true is estimated.",
        ),
        criteria: z.looseObject({
            true: z.string().optional(),
            false: z.string().optional(),
        }).describe("What true and false mean here.").optional(),
    }),
    z.looseObject({
        type: z.literal("choice"),
        instructions: z.string().min(1).describe(
            "Question answered by picking one option.",
        ),
        criteria: z.record(z.string(), z.string()).describe(
            "2 to 255 options: name to description. Add an 'unknown' option " +
                "for insufficient evidence.",
        ),
    }),
    z.looseObject({
        type: z.literal("score"),
        instructions: z.string().min(1).describe(
            "Question rated against the ordered levels.",
        ),
        criteria: z.array(z.string()).min(2).max(10).describe(
            "2 to 10 level descriptions, lowest first, indexed from 0.",
        ),
    }),
]);

/** POST /v1/decisions body - docs.parallel.ai public-openapi.json (read
 *  2026-12-22). `mode` has one value ('fast'), so it is left out. */
export const zParallelDecisionsBody = z.looseObject({
    state: z.union([
        z.string().min(1),
        z.looseObject({}),
        z.array(z.unknown()),
    ]).describe(
        "What the questions are about, as text or JSON, e.g. " +
            "{company: 'Clay', website: 'https://www.clay.com'}.",
    ),
    questions: z.record(z.string().regex(/^[A-Za-z0-9_-]+$/), zQuestion)
        .describe(
            "1 to 100 questions keyed by a name you choose. Types: 'noul' " +
                "(probability that a statement is true), 'choice', 'score'.",
        ),
    advanced_settings: z.looseObject({
        location: z.string().length(2).describe(
            "ISO 3166-1 alpha-2 country code for geo-targeted evidence.",
        ).optional(),
        after_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).describe(
            "Prefer sources published on or after this date (YYYY-MM-DD).",
        ).optional(),
        include_excerpts: z.boolean().describe(
            "Include the passages behind each citation (vendor default true).",
        ).optional(),
    }).describe("Evidence settings.").optional(),
});
