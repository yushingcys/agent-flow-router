import { z } from "zod";
import { agentFields, zFormat, zInstructions } from "../../../schema/common.ts";

/** `POST /v1.0/agent/generations` body (2026-12-25). `files` needs Gamma's
 *  own upload flow, so it is left out; see the provider for the rest. */
export const zAgentGenerationBody = z.object({
    prompt: z.string().min(1).max(400_000).describe(
        "The brief: what to make, plus any source text or markdown to build " +
            "it from.",
    ),
    format: zFormat.optional(),
    numCards: z.number().int().min(1).max(100).describe(
        "Target number of cards (slides). The agent may miss it by one or " +
            "two.",
    ).optional(),
    additionalInstructions: zInstructions.optional(),
    pace: z.enum(["standard", "relaxed"]).describe(
        "relaxed gives the agent up to 40 minutes instead of 20 for more " +
            "review and polish, and uses more credits.",
    ).optional(),
    ...agentFields,
}).strict();
