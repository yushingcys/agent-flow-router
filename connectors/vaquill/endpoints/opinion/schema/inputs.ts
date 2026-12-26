import { z } from "zod";

/** Faithful mirror of the `/us/opinions/{opinion_id}` query string. */
export const zOpinionQuery = z.object({
    format: z.enum(["html", "text"]).describe(
        "`html` (the vendor default) is marked up, with linked citations. " +
            "`text` is the same opinion as plain text.",
    ).optional(),
}).strict();
