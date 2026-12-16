import { defineEndpoint, UsageModelKind } from "@shared/core";
import {
    zBrandSearchPathParams,
    zBrandSearchQueryParams,
} from "./schema/inputs.ts";

/** GET /v2/search/{name} — search brands by name to resolve domains and icons. */
export default defineEndpoint({
    meta: {
        displayName: "Search Brands",
        summary:
            "Search brands by company name to resolve domains, icons, and Brandfetch IDs.",
        description:
            "Search Brandfetch's brand index by partial or full company name " +
            "to discover matching brands with their canonical `domain`, " +
            "`name`, `brandId`, `claimed` status, and icon URL. Use the " +
            "returned `domain` with `brandfetch#v2/brands/{domain}` to fetch " +
            "the full brand kit and firmographics.",
        docsUrl: "https://docs.brandfetch.com/reference/brand-search-api",
        categories: ["company-enrichment", "domain-intelligence"],
        notes: [
            "Free on Brandfetch's Brand Search API (up to 500,000 requests/month).",
            "Some Brandfetch accounts require passing a public Client ID via the optional `c` query parameter.",
        ],
    },
    endpoint: "/v2/search/{name}",
    request: { method: "GET", path: "/v2/search/{name}" },
    input: {
        schema: {
            pathParams: zBrandSearchPathParams,
            queryParams: zBrandSearchQueryParams,
        },
    },
    usage: {
        model: { kind: UsageModelKind.FREE },
    },
});
