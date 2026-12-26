import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /employment/postings */
export default defineEndpoint({
    meta: {
        displayName: "List Company Job Postings",
        summary:
            "List a company's recent LinkedIn job postings with title and role " +
            "family.",
        description:
            "Individual postings from the last 12 months, newest first, each " +
            "classified as retail, engineering, corporate, operations or " +
            "unknown.",
        categories: ["jobs", "equities"],
        notes: [
            "A role_family filter can shorten a page: keep going until " +
            "`next_cursor` is null.",
        ],
    },
    request: { method: "GET", path: "/employment/postings" },
    input: { schema: { queryParams: zQueryParams } },
});
