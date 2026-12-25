import { defineEndpoint } from "@shared/core";
import { zCategoriesQuery } from "./schema/inputs.ts";

/** GET /api/v2/categories - G2's category taxonomy. */
export default defineEndpoint({
    meta: {
        displayName: "List Software Categories",
        summary: "List or search G2's software categories.",
        description:
            "Browse G2's category taxonomy, or find a category by name or " +
            "slug. Each record has a UUID, name, slug and description; " +
            "include=parent,children walks the tree. Pass a category UUID " +
            "to /products as filter[category_id][] to list its products.",
    },
    request: { method: "GET", path: "/categories" },
    input: { schema: { queryParams: zCategoriesQuery.optional() } },
});
