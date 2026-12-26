import { z } from "zod";
import { zCompanyId, zPage } from "../../../schema/common.ts";

/** GET /companies/{company}/episodes */
export const zPathParams = z.strictObject({
    company: zCompanyId,
});

export const zQueryParams = z.strictObject({
    from: z.string().describe(
        "Episodes published on or after. ISO 8601 date or time.",
    ).optional(),
    to: z.string().describe(
        "Episodes published on or before. ISO 8601 date or time.",
    ).optional(),
    min_salience: z.number().int().min(0).max(100).describe(
        "How central the company must be, 0 to 100 (default 0).",
    ).optional(),
    min_confidence: z.number().int().min(0).max(100).describe(
        "Detection confidence, 0 to 100 (default 60).",
    ).optional(),
    sentiment: z.enum(["positive", "neutral", "negative"]).describe(
        "Only this sentiment.",
    ).optional(),
    per_page: z.number().int().min(1).max(100).describe(
        "Results per page (default 25, max 100).",
    ).optional(),
    page: zPage,
});
