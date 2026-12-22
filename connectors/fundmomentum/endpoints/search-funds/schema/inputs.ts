import { z } from "zod";

/** GET /v1/funds query - fundmomentum.vc/openapi.json and
 *  /_api/mcp-tools (read 2026-12-22). `industry` has 54 vendor values that
 *  grow over time, so it is a string here. */
export const zFundSearchQueryParams = z.looseObject({
    stage: z.enum([
        "pre_seed",
        "seed",
        "series_a",
        "series_b",
        "series_c",
        "growth",
        "late_stage",
    ]).describe("Funds that invest at this stage.").optional(),
    country: z.string().describe(
        "Country of the fund's headquarters, spelled out in full, e.g. " +
            "'United States'. Not an ISO code.",
    ).optional(),
    region: z.enum(["DACH", "EU", "Nordics", "UK", "US"]).describe(
        "Region of the fund manager's headquarters.",
    ).optional(),
    industry: z.string().describe(
        "Industry focus, e.g. 'ai_ml', 'fintech', 'climate_sustainability', " +
            "'saas', 'biotech', 'developer_tools', 'cybersecurity'.",
    ).optional(),
    closed_since: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).describe(
        "Only funds whose latest close is on or after this date " +
            "(YYYY-MM-DD). Newest close first.",
    ).optional(),
    limit: z.number().int().min(1).max(25).describe(
        "Funds to return, 1 credit each (vendor default 10, 25 per call on " +
            "an agent key).",
    ).optional(),
    offset: z.number().int().min(0).describe(
        "Matches to skip, for paging. Needs a paid key.",
    ).optional(),
});
