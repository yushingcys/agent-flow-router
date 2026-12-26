import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `academic-paper-search`, EUR 0.03. */
export default defineEndpoint({
    meta: {
        displayName: "Academic Paper Search",
        summary:
            "Search scholarly works by keyword, year and open-access status. Returns titles, authors, citations, abstracts and available publication links.",
        description:
            "Search scholarly works by keyword, year and open-access status. Returns titles, authors, citations, abstracts and available publication links. Source: OpenAlex (OurResearch) scholarly works API.",
        categories: ["academic-search"],
    },
    endpoint: "/x402/v2/academic-paper-search",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "academic-paper-search",
                inputs: data.input.body ?? {},
                max_price_cents: 3,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.03 },
        },
    },
});
