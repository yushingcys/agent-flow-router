import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

/** `POST /tools/answer` - 1 credit for an answer found directly, 3 when the
 *  vendor's model writes it, nothing when `answered` is false. */
export const zAnswerBody = z.object({
    q: z.string().min(1).max(4_000).describe(
        "The question, or a whole prompt.",
    ),
    deep: z.boolean().describe(
        "Read pages when needed (the default). false answers only when an " +
            "answer is readily there.",
    ).optional(),
    schema: z.record(z.string(), z.json()).describe(
        "A JSON schema: the answer comes back as JSON of that shape.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Crawl4AI Answer",
        summary: "Ask a question and get a written answer with its sources.",
        description: "Ask a question in plain words. The answer comes from " +
            "the web's top results, reading pages when needed, and names " +
            "the sources it used. Give a JSON schema to get the answer in " +
            "your own shape.",
        docsUrl: "https://crawl4ai.com/tools/answer",
        categories: ["ai-search"],
        notes: [
            "`data.answered` is false, and the call is free, when no direct " +
            "answer was found: use /web/search then.",
            "With a schema, `data.answer.text` is JSON in a string.",
        ],
    },
    endpoint: "/web/answer",
    request: { method: "POST", path: "/tools/answer" },
    input: { schema: { body: zAnswerBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: ({ data }) => ({
            counts: {
                CREDIT: Math.round(
                    1000 * (data.input.body.deep === false ? 1 : 3),
                ),
            },
        }),
    },
});
