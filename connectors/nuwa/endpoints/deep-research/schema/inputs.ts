import { z } from "zod";

/**
 * Nuwa `POST /api/v1/deep-research` body (gateway.nuwa.world/openapi.json).
 */
export const zDeepResearchBody = z
    .object({
        query: z
            .string()
            .min(1)
            .max(2000)
            .describe(
                "Natural language research query (1-2000 characters). Be " +
                    "specific for best results.",
            ),
    })
    .strict();
