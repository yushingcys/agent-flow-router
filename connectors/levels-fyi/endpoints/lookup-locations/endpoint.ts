import { defineEndpoint } from "@shared/core";
import { zLookupLocationsQuery } from "./schema/inputs.ts";

/** GET /v1/api/lookup/locations - place names to slugs. */
export default defineEndpoint({
    meta: {
        displayName: "Find Location Slug",
        summary:
            "Turn a country, metro or US state name into the slug the pay " +
            "endpoints need.",
        description:
            "Search locations by name and get matching names, slugs and " +
            "types (country, metro area or US state) to use as " +
            "locationSlugs.",
        notes: [
            "120 requests per minute.",
        ],
    },
    request: { method: "GET", path: "/lookup/locations" },
    input: { schema: { queryParams: zLookupLocationsQuery } },
});
