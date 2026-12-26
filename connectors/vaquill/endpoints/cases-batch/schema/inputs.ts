import { z } from "zod";
import { zCaseId } from "../../../schema/case-law.ts";

/** Faithful mirror of the case-law `BatchRequest`. */
export const zCasesBatchBody = z.object({
    caseIds: z.array(zCaseId).min(1).max(200).describe(
        "Case ids to fetch, at most 50 distinct. A repeated id is " +
            "answered, and charged, once; the raw list may hold 200.",
    ),
}).strict();
