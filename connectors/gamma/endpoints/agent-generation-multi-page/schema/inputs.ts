import { z } from "zod";
import { agentFields, zFormat, zInstructions } from "../../../schema/common.ts";

/** `POST /v1.0/agent/generations/multi-page` body (2026-12-25). */
export const zAgentMultiPageBody = z.object({
    pages: z.array(
        z.object({
            prompt: z.string().min(1).max(400_000).describe(
                "What this page should contain.",
            ),
            format: zFormat.describe(
                "Format of this page. Defaults to the top-level format.",
            ).optional(),
            numCards: z.number().int().min(1).max(100).describe(
                "Target number of cards on this page.",
            ).optional(),
            title: z.string().min(1).max(250).describe("Title of this page.")
                .optional(),
            additionalInstructions: zInstructions.describe(
                "Guidance for this page only.",
            ).optional(),
        }).strict(),
    ).min(1).max(5).describe(
        "One to five pages, main page first. Their prompts share a limit of " +
            "400000 characters.",
    ),
    format: zFormat.describe(
        "Format of every page that does not set its own. The gamma becomes a " +
            "site when the first page is a webpage.",
    ).optional(),
    publish: z.boolean().describe(
        "Publish the finished site to the PUBLIC web and return siteUrl.",
    ).optional(),
    ...agentFields,
}).strict();
