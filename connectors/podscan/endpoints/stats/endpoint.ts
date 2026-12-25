import { defineEndpoint } from "@shared/core";

/** GET /stats */
export default defineEndpoint({
    meta: {
        displayName: "Get Podcast Industry Stats",
        summary:
            "Get podcast ecosystem totals: shows, episodes, top genres and " +
            "languages.",
        description:
            "A nightly snapshot of total and active podcasts and episodes, with " +
            "the top categories, languages, countries and hosting companies.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/stats" },
});
