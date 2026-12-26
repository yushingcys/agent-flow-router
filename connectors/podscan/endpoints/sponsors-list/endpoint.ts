import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /sponsors */
export default defineEndpoint({
    meta: {
        displayName: "List Top Podcast Sponsors",
        summary:
            "Rank the brands that sponsor podcasts by reach, show count or " +
            "recent growth.",
        description: "The biggest or newest podcast advertisers.",
        categories: ["podcasts", "ads"],
    },
    request: { method: "GET", path: "/sponsors" },
    input: { schema: { queryParams: zQueryParams } },
});
