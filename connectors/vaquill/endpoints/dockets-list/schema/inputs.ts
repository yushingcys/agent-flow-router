import { z } from "zod";
import {
    zCourtId,
    zCursor,
    zDateFrom,
    zDateTo,
    zJudgeId,
    zLimit,
    zOffset,
} from "../../../schema/case-law.ts";

/** Faithful mirror of the `/us/dockets/list` query string. */
export const zDocketsListQuery = z.object({
    courtId: zCourtId.describe(
        "Only this court, such as `US_FED_CA9`.",
    ).optional(),
    docketNumber: z.string().min(2).max(60).describe(
        "A docket number, matched exactly up to letter case, zero padding " +
            "and a leading `No.`: `21cv1234` finds `1:21-cv-01234`.",
    ).optional(),
    name: z.string().min(3).max(200).describe(
        "Words of the case caption, such as a party name.",
    ).optional(),
    dateFrom: zDateFrom.describe(
        "Earliest filing date, inclusive (`YYYY-MM-DD`).",
    ).optional(),
    dateTo: zDateTo.describe(
        "Latest filing date, inclusive (`YYYY-MM-DD`).",
    ).optional(),
    natureOfSuit: z.string().min(2).max(100).describe(
        "Words of the nature of suit, such as `civil rights`.",
    ).optional(),
    cause: z.string().min(3).max(100).describe(
        "Words of the cause of action as the docket states it, such as " +
            "`42:1983`.",
    ).optional(),
    assignedJudgeId: zJudgeId.describe(
        "Only dockets assigned to this judge.",
    ).optional(),
    jurisdictionBasis: z.enum([
        "federal_question",
        "diversity",
        "us_government_plaintiff",
        "us_government_defendant",
        "other",
    ]).describe("Only dockets filed on this basis of jurisdiction.").optional(),
    appealFromCourtId: zCourtId.describe(
        "Only dockets appealed from this court.",
    ).optional(),
    terminated: z.boolean().describe(
        "`true` for dockets with a termination date, `false` for dockets " +
            "with none held.",
    ).optional(),
    terminatedFrom: zDateFrom.describe(
        "Earliest termination date, inclusive (`YYYY-MM-DD`).",
    ).optional(),
    terminatedTo: zDateTo.describe(
        "Latest termination date, inclusive (`YYYY-MM-DD`).",
    ).optional(),
    sort: z.enum(["filed_desc", "filed_asc"]).describe(
        "`filed_desc` (the vendor default) is newest filing first, " +
            "`filed_asc` oldest first.",
    ).optional(),
    limit: zLimit.optional(),
    offset: zOffset.optional(),
    cursor: zCursor.optional(),
}).strict();
