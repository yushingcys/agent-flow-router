import { defineEndpoint } from "@shared/core";

/** GET /iab-categories */
export default defineEndpoint({
    meta: {
        displayName: "List IAB Categories",
        summary:
            "List the IAB advertising categories Podscan assigns to episodes.",
        description:
            "The IAB content taxonomy entries used in Podscan analysis.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/iab-categories" },
});
