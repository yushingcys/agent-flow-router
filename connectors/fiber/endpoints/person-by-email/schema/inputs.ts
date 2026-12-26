import { z } from "zod";

/** POST /v1/email-to-person/single body (spec `reverseEmailLookup`). */
export const zPersonByEmailBody = z.object({
    email: z.string().email().describe(
        "Email address whose owner you want to find.",
    ),
    refreshNotFoundResults: z.boolean().describe(
        "Search again for an email recently not found, instead of " +
            "returning the saved answer.",
    ).optional(),
}).strict();
