import { z } from "zod";
import { zLimit, zOffset } from "../../../schema/case-law.ts";

/** Faithful mirror of the `/us/cases/{case_id}/statutes` query. */
export const zCaseStatutesQuery = z.object({
    resolvedOnly: z.boolean().describe(
        "Only citations that resolved to exactly one statute section.",
    ).optional(),
    limit: zLimit.optional(),
    offset: zOffset.optional(),
}).strict();
