import { z } from "zod";
import { zPage, zSponsorId } from "../../../schema/common.ts";

/** GET /sponsors/{sponsor}/podcasts */
export const zPathParams = z.strictObject({
    sponsor: zSponsorId,
});

export const zQueryParams = z.strictObject({
    days: z.union([z.literal(7), z.literal(30), z.literal(90), z.literal(365)])
        .describe("Only activity in the last 7, 30, 90 or 365 days.")
        .optional(),
    from: z.string().describe("Start date, YYYY-MM-DD, instead of days.")
        .optional(),
    to: z.string().describe("End date, YYYY-MM-DD.").optional(),
    sort: z.enum(["prs_score", "last_sponsored", "episode_count"]).describe(
        "Sort field (default prs_score, the reach score).",
    ).optional(),
    per_page: z.number().int().min(1).max(100).describe(
        "Results per page, up to 100.",
    ).optional(),
    page: zPage,
});
