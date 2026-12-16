import { z } from "zod";

/** `POST /screener/persondb/search` request body (docs.crustdata.com). */
export const zPersonSearchBody = z.strictObject({
    filters: z.record(z.string(), z.unknown()).describe(
        "Crustdata person filter object, e.g. `{ filter_type: 'current_employers.title', type: '(.)', value: 'CTO' }` " +
            "or a compound `{ op: 'and', conditions: [...] }` tree.",
    ),
    limit: z.number().int().min(1).max(1000).optional().describe(
        "Maximum person profiles to return per page (1-1000, default 25). Billed at 0.03 credits per result.",
    ),
    cursor: z.string().min(1).optional().describe(
        "Pagination cursor returned by a previous search response.",
    ),
});
