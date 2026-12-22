import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zLpFilterQueryParams } from "../../schema/lp-filter.ts";

/** GET /v1/lps/coverage - LP counts for a filter. Free. */
export default defineEndpoint({
    meta: {
        displayName: "Count Limited Partners",
        summary:
            "Count limited partners by country and type, free, before pulling records.",
        description: "See how many limited partners match a country and " +
            "type, and how many of them back emerging managers. Counts " +
            "only, no names.",
        docsUrl: "https://fundmomentum.vc/openapi.json",
        categories: ["funding-data"],
        notes: ["Counts under 5 come back as '<5' and zero as 'none'."],
    },
    endpoint: "/lps/coverage",
    request: { method: "GET", path: "/v1/lps/coverage" },
    input: { schema: { queryParams: zLpFilterQueryParams } },
    usage: { model: { kind: UsageModelKind.FREE } },
});
