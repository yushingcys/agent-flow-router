import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /podcasts/search */
export default defineEndpoint({
    meta: {
        displayName: "Search Podcasts",
        summary:
            "Search podcasts by name, topic or publisher, filtered by audience " +
            "and language.",
        description:
            "Full-text search over podcast names, descriptions, websites and " +
            "publishers. Filter by category, language, region, audience size, " +
            "episode count, last episode date, and whether the show has guests " +
            "or sponsors. Each show carries its reach: ratings, audience " +
            "estimate, social links and contact email.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/podcasts/search" },
    input: { schema: { queryParams: zQueryParams } },
});
