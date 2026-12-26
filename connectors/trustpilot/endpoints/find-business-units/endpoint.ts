import { defineEndpoint } from "@shared/core";
import { zFindQuery } from "./schema/inputs.ts";

/** GET /v1/business-units - by exact domain, category or country. */
export default defineEndpoint({
    meta: {
        displayName: "Find Businesses",
        summary: "Find Trustpilot businesses by exact domain, category or " +
            "country.",
        description:
            "Get the Business Unit ID behind an exact domain, or list the " +
            "businesses in a category or country. Returns id, name and " +
            "country per business, up to 100 per page. When you only have " +
            "a name or part of a domain, use /business-units/search.",
        notes: [
            "A category without a countryCode returns US businesses.",
        ],
    },
    request: { method: "GET", path: "/business-units" },
    input: { schema: { queryParams: zFindQuery } },
});
