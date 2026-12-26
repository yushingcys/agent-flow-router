import { z } from "zod";
import { zCountry, zState } from "../../../schema/common.ts";

/** cloro POST /v1/monitor/bing/aimode request body (OpenAPI mirror). */
export const zBingAimodeBody = z.strictObject({
    prompt: z.string().min(1).max(3500).describe(
        "The prompt to send, at most 3,500 characters after URL encoding " +
            "(fewer for non-Latin scripts). It cannot contain site: or url:, " +
            "even inside a word such as website:.",
    ),
    country: zCountry,
    state: zState.optional(),
    include: z.strictObject({
        html: z.boolean().optional().describe(
            "Include a URL to the full HTML of the page.",
        ),
        markdown: z.boolean().optional().describe(
            "Include the answer as markdown.",
        ),
        ads: z.boolean().optional().describe(
            "Include the sponsored products and text ads above the answer. " +
                "Adds 1 credit, also when Bing shows none.",
        ),
    }).optional(),
});
