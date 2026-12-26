import { z } from "zod";
import { zPage } from "../../../schema/common.ts";

/** GET /topics/search */
export const zQueryParams = z.strictObject({
    query: z.string().min(1).describe(
        'Words must all appear. Supports AND, OR, NOT, "exact phrase", ' +
            '"near phrase"~5, (groups), -exclude and wild* endings.',
    ),
    per_page: z.number().int().min(1).max(100).describe(
        "Results per page (default 25, max 100).",
    ).optional(),
    page: zPage,
});
