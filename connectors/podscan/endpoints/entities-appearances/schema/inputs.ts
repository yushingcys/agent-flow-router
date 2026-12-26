import { z } from "zod";
import {
    zEntityId,
    zEntityRole,
    zPage,
    zPodcastId,
} from "../../../schema/common.ts";

/** GET /entities/{entityId}/appearances */
export const zPathParams = z.strictObject({
    entityId: zEntityId,
});

export const zQueryParams = z.strictObject({
    role: zEntityRole.describe("Only this role.").optional(),
    podcast_id: zPodcastId.describe("Only this podcast.").optional(),
    from: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).describe(
        "From this date, YYYY-MM-DD.",
    ).optional(),
    to: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).describe(
        "Up to this date, YYYY-MM-DD.",
    ).optional(),
    per_page: z.number().int().min(1).max(100).describe(
        "Results per page (default 25, max 100).",
    ).optional(),
    page: zPage,
});
