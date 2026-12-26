import { z } from "zod";
import { zCountry, zPrompt, zState } from "../../../schema/common.ts";

/** cloro POST /v1/monitor/gemini request body (OpenAPI mirror). */
export const zGeminiBody = z.strictObject({
    prompt: zPrompt.describe("The prompt to send."),
    country: zCountry,
    include: z.strictObject({
        markdown: z.boolean().optional().describe(
            "Include the answer as markdown.",
        ),
        html: z.boolean().optional().describe(
            "Include the HTML of the response.",
        ),
        rawResponse: z.boolean().optional().describe(
            "Include the raw streaming response events.",
        ),
    }).optional(),
    state: zState.optional(),
});
