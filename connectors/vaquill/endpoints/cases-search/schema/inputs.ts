import { z } from "zod";
import {
    zCourtId,
    zCourtLevel,
    zCourtState,
    zCourtSystem,
    zDateFrom,
    zDateTo,
    zJudgeId,
    zLimit,
    zOffset,
    zPublicationStatus,
} from "../../../schema/case-law.ts";

/** Faithful mirror of `CaseLawSearchRequest`. */
export const zCasesSearchBody = z.object({
    query: z.string().min(1).max(1000).describe(
        "Words to find in opinion text; all must appear. Double quotes " +
            "make an exact phrase (up to 3). Uppercase `OR` and `NOT`, a " +
            "leading `-`, parentheses, a trailing `*` and `w/n` proximity make " +
            "it a Boolean query. At most 50 words outside quotes.",
    ),
    courtIds: z.array(zCourtId).max(50).describe(
        "Only these courts, up to 50.",
    ).optional(),
    state: zCourtState.optional(),
    courtSystem: zCourtSystem.optional(),
    courtLevel: zCourtLevel.optional(),
    dateFrom: zDateFrom.optional(),
    dateTo: zDateTo.optional(),
    publicationStatus: z.array(zPublicationStatus).max(7).describe(
        "Only decisions with one of these publication statuses.",
    ).optional(),
    judgeId: zJudgeId.describe(
        "Only cases this judge sat on or wrote an opinion in.",
    ).optional(),
    caseName: z.string().min(3).max(200).describe(
        "Only cases whose title contains this text, any letter case.",
    ).optional(),
    docketNumber: z.string().min(3).max(200).describe(
        "Only cases whose docket number contains this text.",
    ).optional(),
    minCitedBy: z.number().int().min(1).max(1_000_000).describe(
        "Only cases cited by at least this many other cases.",
    ).optional(),
    sort: z.enum([
        "relevance",
        "decision_date",
        "decision_date_asc",
        "cited_by",
    ])
        .describe(
            "`relevance` (the vendor default), `decision_date` (newest " +
                "first), `decision_date_asc` (oldest first) or `cited_by` " +
                "(most cited first).",
        ).optional(),
    passages: z.number().int().min(1).max(3).describe(
        "Passages of the best matching opinion per hit, about 500 " +
            "characters each. The vendor default is 1; the price does not " +
            "change.",
    ).optional(),
    limit: zLimit.optional(),
    offset: zOffset.optional(),
    cursor: z.string().describe(
        "The `nextCursor` of the previous page. Replaces `offset`; only " +
            "valid for the same query and filters.",
    ).optional(),
}).strict();
