import { defineEndpoint } from "@shared/core";
import { zCategoriesQuery } from "./schema/inputs.ts";

/** GET /v1/categories - Trustpilot's category tree. */
export default defineEndpoint({
    meta: {
        displayName: "List Categories",
        summary: "List Trustpilot's business categories and how many " +
            "businesses each has.",
        description:
            "List the category ids used across Trustpilot with their " +
            "parent, children and number of businesses. Pass a category " +
            "id to /business-units to list the businesses in it.",
        notes: [
            "Needs the Insights API product on the key; a Display API key " +
            "answers 403.",
        ],
    },
    request: { method: "GET", path: "/categories" },
    input: { schema: { queryParams: zCategoriesQuery.optional() } },
});
