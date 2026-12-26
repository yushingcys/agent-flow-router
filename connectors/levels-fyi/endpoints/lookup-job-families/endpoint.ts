import { defineEndpoint } from "@shared/core";
import { zLookupQuery } from "../../schema/common.ts";

/** GET /v1/api/lookup/job-families - role names to slugs. */
export default defineEndpoint({
    meta: {
        displayName: "Find Job Family Slug",
        summary:
            "Turn a role name into the job family slug the pay endpoints " +
            "need.",
        description:
            "Search job families by role name and get matching names and " +
            "slugs to use as jobFamilySlug.",
        notes: [
            "120 requests per minute.",
        ],
    },
    request: { method: "GET", path: "/lookup/job-families" },
    input: { schema: { queryParams: zLookupQuery } },
});
