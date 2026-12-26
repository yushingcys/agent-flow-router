import { z } from "zod";
import { zOpinionId } from "../../../schema/case-law.ts";

/** Faithful mirror of `OpinionBatchRequest`. */
export const zOpinionsBatchBody = z.object({
    opinionIds: z.array(zOpinionId).min(1).max(100).describe(
        "Opinion ids to fetch, at most 20 distinct. A repeated id is " +
            "answered, and charged, once; the raw list may hold 100.",
    ),
    format: z.enum(["html", "text"]).describe(
        "`html` (the vendor default) is marked up, with linked citations. " +
            "`text` is plain text.",
    ).optional(),
}).strict();
