import { z } from "zod";
import {
    zCourtId,
    zCourtState,
    zCursor,
    zDateFrom,
    zDateTo,
    zJudgeId,
    zLimit,
    zPublicationStatus,
} from "../../../schema/case-law.ts";

/** Faithful mirror of the `/us/cases/list` query string. */
export const zCasesListQuery = z.object({
    courtId: z.array(zCourtId).max(50).describe(
        "Only these courts, up to 50.",
    ).optional(),
    state: zCourtState.optional(),
    judgeId: zJudgeId.describe(
        "Only cases this judge sat on or wrote an opinion in.",
    ).optional(),
    judgeRole: z.enum(["any", "authored", "panel"]).describe(
        "With `judgeId`: `authored` for cases the judge wrote in, `panel` " +
            "for cases the judge sat on, `any` (the vendor default) for " +
            "either.",
    ).optional(),
    dateFrom: zDateFrom.optional(),
    dateTo: zDateTo.optional(),
    publicationStatus: z.array(zPublicationStatus).max(7).describe(
        "Only cases with one of these publication statuses.",
    ).optional(),
    sort: z.enum(["decision_date", "decision_date_asc"]).describe(
        "`decision_date` (the vendor default) is newest first, " +
            "`decision_date_asc` oldest first.",
    ).optional(),
    cursor: zCursor.optional(),
    limit: zLimit.optional(),
}).strict();
