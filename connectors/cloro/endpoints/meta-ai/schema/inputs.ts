import { z } from "zod";
import { zCountry, zPrompt, zState } from "../../../schema/common.ts";

/** cloro POST /v1/monitor/meta-ai request body (OpenAPI mirror). */
export const zMetaAiBody = z.strictObject({
    prompt: zPrompt.describe("The prompt to send to Meta AI."),
    country: zCountry,
    state: zState.optional(),
    include: z.strictObject({
        html: z.boolean().optional().describe(
            "Include a URL to the page Meta AI drew for the answer.",
        ),
        markdown: z.boolean().optional().describe(
            "Include the answer as markdown.",
        ),
        rawResponse: z.boolean().optional().describe(
            "Include Meta AI's raw answer payload.",
        ),
        placeDetails: z.boolean().optional().describe(
            "Include the details of every place in the answer. Adds 2 " +
                "credits, whatever the number of places, and takes longer.",
        ),
    }).optional(),
});
