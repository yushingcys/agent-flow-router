import { z } from "zod";
import { zLimit, zOffset } from "../../../schema/case-law.ts";

/** Faithful mirror of the `/us/cases/{case_id}/parentheticals` query. */
export const zCaseParentheticalsQuery = z.object({
    limit: zLimit.optional(),
    offset: zOffset.optional(),
}).strict();
