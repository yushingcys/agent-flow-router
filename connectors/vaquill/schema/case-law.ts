import { z } from "zod";
import {
    Unit,
    type UsageConsolidateFn,
    type UsageEvidenceFn,
    UsageModelKind,
} from "@shared/core";

/**
 * Fragments shared by the case-law endpoints (cases, opinions, dockets,
 * judges, courts, oral arguments): the record ids, the filters several
 * lists take, and the two billing shapes nearly all of them settle on.
 *
 * Values are the published ones from
 * https://api.vaquill.ai/external/openapi.json (read 2026-12-25), faithful
 * mirror, optionality only (design D25).
 */

export const zCaseId = z.string().regex(/^USCASE_[0-9A-F]{20}$/).describe(
    "The case id: `USCASE_` and 20 uppercase hex characters, as returned " +
        "by the case search, the case list or the citation resolver.",
);
export const zOpinionId = z.string().regex(/^USOP_[0-9A-F]{20}$/).describe(
    "The opinion id: `USOP_` and 20 uppercase hex characters, listed under " +
        "`opinions` on a case and as `leadOpinionId` on a search hit.",
);
export const zJudgeId = z.string().regex(/^USJDG_[0-9A-F]{20}$/).describe(
    "The judge id: `USJDG_` and 20 uppercase hex characters, as returned " +
        "by the judge search.",
);
export const zDocketId = z.string().regex(/^USDKT_[0-9A-F]{20}$/).describe(
    "The docket id: `USDKT_` and 20 uppercase hex characters, as returned " +
        "by the docket search or on a case.",
);
export const zCourtId = z.string().regex(/^US_[A-Z0-9_]{2,40}$/).describe(
    "The court id, such as `US_FED_SCOTUS` or `US_FED_CA9`. The free court " +
        "list names every one.",
);

export const zCasePath = z.object({ case_id: zCaseId }).strict();
export const zOpinionPath = z.object({ opinion_id: zOpinionId }).strict();
export const zJudgePath = z.object({ judge_id: zJudgeId }).strict();

/** The 50 states, DC and the five territories. Case law covers four
 *  territories the statutes vocabularies in `common.ts` do not. */
export const zCourtState = z.enum([
    "al",
    "ak",
    "as",
    "az",
    "ar",
    "ca",
    "co",
    "ct",
    "de",
    "dc",
    "fl",
    "ga",
    "gu",
    "hi",
    "id",
    "il",
    "in",
    "ia",
    "ks",
    "ky",
    "la",
    "me",
    "md",
    "ma",
    "mi",
    "mn",
    "ms",
    "mo",
    "mt",
    "ne",
    "nv",
    "nh",
    "nj",
    "nm",
    "ny",
    "nc",
    "nd",
    "mp",
    "oh",
    "ok",
    "or",
    "pa",
    "pr",
    "ri",
    "sc",
    "sd",
    "tn",
    "tx",
    "ut",
    "vt",
    "vi",
    "va",
    "wa",
    "wv",
    "wi",
    "wy",
]).describe(
    "Two-letter state or territory code: only courts that sit there, " +
        "federal trial and bankruptcy courts included.",
);

export const zCourtSystem = z.enum([
    "federal",
    "state",
    "territorial",
    "tribal",
    "military",
]).describe("Only courts of this system.");

export const zCourtLevel = z.enum([
    "supreme",
    "appellate",
    "trial",
    "bankruptcy",
    "bankruptcy_appellate",
    "special",
    "attorney_general",
    "agency",
    "other",
]).describe("Only courts of this level.");

export const zPublicationStatus = z.enum([
    "published",
    "unpublished",
    "unknown",
    "errata",
    "separate",
    "in_chambers",
    "relating_to",
]);

export const zCourtInclude = z.enum(["coverage", "coverage.years"]).describe(
    "`coverage` adds what is held for each court: dated decisions, first " +
        "and last year, newest decision, when one was last added. " +
        "`coverage.years` adds the decisions per year as well. Free either " +
        "way.",
);

export const zDateFrom = z.iso.date().describe(
    "Earliest date, inclusive (`YYYY-MM-DD`). A date known only to the " +
        "month or year counts as the first day of that period.",
);
export const zDateTo = z.iso.date().describe(
    "Latest date, inclusive (`YYYY-MM-DD`). A date known only to the month " +
        "or year counts as the first day of that period.",
);

export const zLimit = z.number().int().min(1).max(100).describe(
    "Rows per page, 1 to 100. The vendor default is 20. The price is per " +
        "page, so a larger page costs the same.",
);
export const zOffset = z.number().int().min(0).max(10_000).describe(
    "Rows to skip, 0 to 10000.",
);
export const zCursor = z.string().max(300).describe(
    "The `nextCursor` of the previous page. Keep the same filters; omit it " +
        "for the first page.",
);

/** The citation graph's query, the same on a case and on an opinion. */
export const zCitationsQuery = z.object({
    direction: z.enum(["cites", "cited_by", "citedBy"]).describe(
        "`cited_by` (the vendor default): what cites this one. `cites`: " +
            "what this one cites. `citedBy` is an alias of `cited_by`.",
    ).optional(),
    category: z.enum(["negative", "caution", "neutral"]).describe(
        "Only references of this kind.",
    ).optional(),
    treatment: z.enum([
        "overruled",
        "abrogated",
        "reversed",
        "vacated",
        "superseded",
        "disapproved",
        "distinguished",
        "criticized",
        "questioned",
        "limited",
        "declined_to_follow",
        "followed",
        "cited",
        "explained",
        "relied_on",
    ]).describe("Only references with this treatment.").optional(),
    limit: zLimit.optional(),
    offset: zOffset.optional(),
}).strict();

/**
 * PAGE billing: a flat draw per page that holds at least one row.
 *
 * The vendor's own docs disagree on an EMPTY page: each route's reference
 * says it is refunded, the pricing card and the guide say it is charged. The
 * caller pays nothing for one either way, so the billable quantity is "a
 * page with rows", counted 1 or 0, and `consolidate` declines the claim on
 * an empty page (the `#search` rule, see provider.ts).
 *
 * Two answers with rows are documented as free and claim 0: a stored answer
 * served while the database is down (`stale: true`), and a search whose text
 * index timed out (`textSearchTimedOut: true`). A zero claim prunes to an
 * empty one and falls back to the fold, so the count is 0 for those too.
 */
export const pageUsage = (amount: number) => ({
    model: {
        kind: UsageModelKind.PER_UNIT,
        unit: Unit.RESULT,
        consumes: { credit: "default", amount },
        label: "page",
        description: "one per page that holds at least one row, whatever " +
            "the row count; an empty page is free",
    } as const,
    estimate: () => ({ counts: { RESULT: 1 } }),
    evidence: ({ data, utils }: Parameters<UsageEvidenceFn>[0]) => {
        const rows = utils.json.optionalLen(data.output, "$.results") ?? 0;
        const free = utils.json.optionalGet(data.output, "$.stale") === true ||
            utils.json.optionalGet(data.output, "$.textSearchTimedOut") ===
                true;
        return { counts: { RESULT: rows > 0 && !free ? 1 : 0 } };
    },
    consolidate: ({ data, utils }: Parameters<UsageConsolidateFn>[0]) => {
        const { value, rest } = utils.json.pluck(
            data.output,
            "$.creditsConsumed",
        );
        const rows = utils.json.optionalLen(data.output, "$.results") ?? 0;
        return {
            credits: {
                ...(typeof value === "number" && rows > 0
                    ? { default: value }
                    : {}),
            },
            output: rest,
        };
    },
});

/**
 * RECORD billing: a flat draw per record read by id. An unknown (404) or
 * withdrawn (410) id is an error and bills nothing. A `stale` answer and an
 * opinion with no text to serve (`bodyUnavailable`) are 200s the vendor does
 * not charge for, so the record is counted 1 or 0 rather than left flat.
 */
export const recordUsage = (amount: number) => ({
    model: {
        kind: UsageModelKind.PER_UNIT,
        unit: Unit.RESULT,
        consumes: { credit: "default", amount },
        label: "record",
        description: "one per record served",
    } as const,
    estimate: () => ({ counts: { RESULT: 1 } }),
    evidence: ({ data, utils }: Parameters<UsageEvidenceFn>[0]) => {
        const free = utils.json.optionalGet(data.output, "$.stale") === true ||
            utils.json.optionalGet(data.output, "$.bodyUnavailable") === true;
        return { counts: { RESULT: free ? 0 : 1 } };
    },
});

/** BATCH evidence: one per record under `results`. Ids that matched nothing
 *  are listed apart by the vendor and are not charged. */
export const batchEvidence = (
    { data, utils }: Parameters<UsageEvidenceFn>[0],
) => {
    const rows = utils.json.optionalLen(data.output, "$.results") ?? 0;
    const stale = utils.json.optionalGet(data.output, "$.stale") === true;
    return { counts: { RESULT: stale ? 0 : rows } };
};
