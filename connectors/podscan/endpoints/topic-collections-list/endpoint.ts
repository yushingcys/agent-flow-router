import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /topic-collections */
export default defineEndpoint({
    meta: {
        displayName: "List Curated Collections",
        summary: "Browse curated lists of the best podcasts about a subject.",
        description:
            "Collections with at least 5 podcasts, most relevant first.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/topic-collections" },
    input: { schema: { queryParams: zQueryParams } },
});
