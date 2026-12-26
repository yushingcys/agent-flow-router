import { z } from "zod";

/** GET /google/gemini query (https://litescrape.com/docs/google-gemini, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zGoogleGeminiQuery = z.object({
    prompt: z.string().min(1).max(32000).describe(
        "Text prompt for a new or continued Gemini conversation. Text only. Use subsequent_request_token to continue a conversation. File uploads and model selection are not accepted.",
    ),
    hl: z.string().regex(/^[a-zA-Z]{2,3}(?:-[a-zA-Z]{2,4})?$/).describe(
        "Gemini interface language code; ask for a reply language in the prompt. Default 'en'.",
    ).optional(),
    continuable: z.boolean().describe(
        "Return a subsequent_request_token for continuing this conversation. Set to true on the first request and on each follow-up that needs another token. Default false.",
    ).optional(),
    subsequent_request_token: z.string().min(1).max(32768).describe(
        "Token from the previous reply, sent with your next prompt using the same API key. Use the newest token for each follow-up. Tokens expire one hour after they are issued and can become unavailable sooner. Treat tokens as sensitive. Invalid, expired or unavailable continuations fail without starting a new conversation and are not billed.",
    ).optional(),
    include_citations: z.boolean().describe(
        "Return Gemini's structured sources with matching passages in the reply. Defaults to off. An uncited reply returns an empty list. This option does not force a web search.",
    ).optional(),
}).strict();
