import { z } from "zod";
import { zPodcastId, zSponsorId } from "../../../schema/common.ts";

/** GET /sponsors/{sponsor}/podcasts/{podcast}/episodes */
export const zPathParams = z.strictObject({
    sponsor: zSponsorId,
    podcast: zPodcastId,
});

export const zQueryParams = z.strictObject({
    days: z.union([z.literal(7), z.literal(30), z.literal(90), z.literal(365)])
        .describe("Only activity in the last 7, 30, 90 or 365 days.")
        .optional(),
    from: z.string().describe("Start date, YYYY-MM-DD, instead of days.")
        .optional(),
    to: z.string().describe("End date, YYYY-MM-DD.").optional(),
    limit: z.number().int().min(1).max(25).describe(
        "Episodes to return, up to 25.",
    ).optional(),
});
