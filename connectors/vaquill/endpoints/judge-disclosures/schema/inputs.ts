import { z } from "zod";
import { zLimit, zOffset } from "../../../schema/case-law.ts";

/** Faithful mirror of the `/us/judges/{judge_id}/disclosures` query. */
export const zJudgeDisclosuresQuery = z.object({
    limit: zLimit.optional(),
    offset: zOffset.optional(),
}).strict();
