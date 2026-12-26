import { defineEndpoint } from "@shared/core";

/** GET /categories */
export default defineEndpoint({
    meta: {
        displayName: "List Podcast Categories",
        summary:
            "List every podcast genre with the ct_ id that search filters take.",
        description: "All Podscan categories with their ids and names.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/categories" },
});
