import { z } from "zod";

/** AnyAPI's query controls, shared by every `/v1/run/{sku}`: a price
 *  ceiling, and context-budget controls that shape the returned `output`
 *  only and leave the charge unchanged. */
export const zQuery = z.strictObject({
    jq: z.string().min(1).describe(
        "A jq expression run against the result; its output replaces " +
            "`output` (several outputs collect into an array), for example " +
            "`.data | {title, md: .markdown[:3500]}`. On failure the full " +
            "result comes back with a `jqError`. Does not change cost.",
    ).optional(),
    fields: z.string().min(1).describe(
        "Comma-separated keys (dotted paths allowed) to keep on each " +
            "result item, relative to the item rather than the envelope. " +
            "Does not change cost.",
    ).optional(),
    max_items: z.number().int().min(0).describe(
        "Cap the number of result rows returned; a `_truncated` note " +
            "reports how many were withheld. Does not change cost.",
    ).optional(),
    summary: z.boolean().describe(
        "Return only a structural outline (top-level keys, item counts, " +
            "per-field byte sizes) instead of the data. Does not change cost.",
    ).optional(),
    max_cost_usd: z.string().regex(/^\d+(\.\d+)?$/).describe(
        "The most this request may cost, in US dollars at AnyAPI's own " +
            'prices, for example "0.05". Sources that would charge more are ' +
            "skipped; if none is left the request is refused at no charge.",
    ).optional(),
});
