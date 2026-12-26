import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zGoogleGeminiQuery } from "./schema/inputs.ts";

/** GET /google/gemini - Ask Gemini. */
export default defineEndpoint({
    meta: {
        displayName: "Ask Gemini",
        summary:
            "Ask Gemini a text question, optionally continue a conversation and return public source links tied to exact passages in the completed answer.",
        description:
            "Ask Gemini a text question, optionally continue a conversation and return public source links tied to exact passages in the completed answer. Uncited replies are identified when citations are requested. Returns text, citations when requested, and subsequent_request_token for the next turn.",
        docsUrl: "https://litescrape.com/docs/google-gemini",
        categories: ["ai-search"],
    },
    request: { method: "GET", path: "/google/gemini" },
    input: { schema: { queryParams: zGoogleGeminiQuery } },
    usage: {
        /** One Litescrape credit per call that returned a result group (the
         *  flat card cited in provider.ts). */
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "calls with results",
            description: "calls whose response carried a result group",
            consumes: { credit: "default", amount: 1 },
        },
        /** 1 when a documented result group is non-empty and the vendor's
         *  `billed` flag does not say the call was free. */
        evidence: ({ data, utils }) => {
            const hit = ["text"].some((key) => {
                const value = utils.json.optionalGet(data.output, "$." + key);
                if (value === undefined || value === null) return false;
                return typeof value === "object"
                    ? Object.keys(value).length > 0
                    : value !== "";
            });
            const billed = utils.json.optionalGet(data.output, "$.billed");
            return { counts: { RESULT: hit && billed !== false ? 1 : 0 } };
        },
    },
});
