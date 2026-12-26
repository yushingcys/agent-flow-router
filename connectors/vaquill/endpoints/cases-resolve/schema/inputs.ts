import { z } from "zod";

/** Mirror of `ResolveRequest`, less `includeStatus` (see endpoint.ts). */
export const zCasesResolveBody = z.object({
    citations: z.array(z.string().min(1).max(200)).min(1).max(100).describe(
        "Reporter citations such as `410 U.S. 113`, without the case name. " +
            "One result per entry, in order.",
    ).optional(),
    text: z.string().min(1).max(200_000).describe(
        "A document of up to 200,000 characters to find case citations in, " +
            "at most 300 distinct ones.",
    ).optional(),
}).strict();
