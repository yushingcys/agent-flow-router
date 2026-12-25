import { z } from "zod";

/** GET /v1/business-units/{businessUnitId}/reviews/latest query. */
export const zLatestReviewsQuery = z.object({
    limit: z.number().int().min(1).max(5).describe("Number of reviews, 1-5.")
        .optional(),
}).strict();
