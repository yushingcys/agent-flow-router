import { z } from "zod";
import { zNextToken } from "../../../schema/common.ts";

/** GET /v1/business-units/{businessUnitId}/reviews query. */
export const zReviewsQuery = z.object({
    startDate: z.string().min(1).describe(
        "Reviews from this ISO 8601 date, e.g. 2026-01-31.",
    ).optional(),
    endDate: z.string().min(1).describe("Reviews up to this ISO 8601 date.")
        .optional(),
    nextToken: zNextToken.optional(),
}).strict();
