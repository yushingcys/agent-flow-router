import { defineEndpoint } from "@shared/core";
import { zSearchQuery } from "./schema/inputs.ts";

/** GET /v1/business-units/search - fuzzy search by name or domain. */
export default defineEndpoint({
    meta: {
        displayName: "Search Businesses",
        summary: "Search Trustpilot businesses by name or part of a domain.",
        description:
            "Fuzzy search over every business on Trustpilot. Returns up " +
            "to 100 matches per page, each with its Business Unit ID, " +
            "name, domains, country, TrustScore, stars and number of " +
            "reviews. For an exact domain, or to list a category or " +
            "country, use /business-units.",
    },
    request: { method: "GET", path: "/business-units/search" },
    input: { schema: { queryParams: zSearchQuery } },
});
