import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /podcasts/rankings */
export default defineEndpoint({
    meta: {
        displayName: "Rank Podcasts by Reach",
        summary:
            "List podcasts ranked by Podscan Reach Score, within a score range.",
        description:
            "Podcasts ordered by the Podscan Reach Score, a 0 to 100 measure " +
            "built from ratings, reviews and audience size, with the score " +
            "distribution over the whole database.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/podcasts/rankings" },
    input: { schema: { queryParams: zQueryParams } },
    timeouts: { requestMs: 120_000, runMs: 150_000 },
});
