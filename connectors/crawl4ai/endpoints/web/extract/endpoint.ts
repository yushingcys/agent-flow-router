import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

/** `POST /tools/extract` - 3 credits with 5,000 model tokens included, then
 *  0.65 per 1,000 more. `max_credits` is the vendor's own spending cap. */
export const zExtractBody = z.object({
    url: z.string().regex(/^https?:\/\//).describe(
        "The page to read. Give url or content.",
    ).optional(),
    content: z.string().min(1).describe(
        "Your own text, Markdown or HTML, instead of a URL.",
    ).optional(),
    instruction: z.string().min(1).describe(
        "What to take from the page, in plain words.",
    ).optional(),
    schema: z.record(z.string(), z.json()).describe(
        "A JSON schema each row must match.",
    ).optional(),
    example: z.record(z.string(), z.json()).describe(
        "A sample of the shape you want (structure, not values).",
    ).optional(),
    max_credits: z.number().min(3).describe(
        "The most this call may charge, in credits of $0.001. A call that " +
            "would cost more stops, free, and says what it needs.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Crawl4AI Extract",
        summary:
            "Say what you want from a page in plain words and get typed rows.",
        description:
            "Give a URL, or your own text, and say what to take from " +
            "it. A model reads the page and returns typed rows, shaped by " +
            "your JSON schema when you give one. $0.003 a call for most " +
            "pages; a very long page costs more.",
        docsUrl: "https://crawl4ai.com/tools/extract",
        categories: ["web-extraction"],
        notes: [
            "Give an instruction, a schema, or both.",
            "Set max_credits to bound the cost of a long page: 5,000 model " +
            "tokens are included, each 1,000 more costs 0.65 credit.",
        ],
    },
    endpoint: "/web/extract",
    request: { method: "POST", path: "/tools/extract" },
    input: { schema: { body: zExtractBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        /** The caller's own cap when there is one: it is what the call may
         *  cost. */
        estimate: ({ data }) => ({
            counts: {
                CREDIT: Math.round(1000 * (data.input.body.max_credits ?? 3)),
            },
        }),
    },
});
