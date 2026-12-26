import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /search/deep */
export default defineEndpoint({
    meta: {
        displayName: "Search Whole Transcripts",
        summary:
            "Search spoken podcast content only, with the full show record on " +
            "every result.",
        description:
            "Transcript-first search: it always looks inside what was said and " +
            "returns each episode with its full podcast. Use " +
            "podscan#episodes/search when you need filters.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/search/deep" },
    input: { schema: { queryParams: zQueryParams } },
});
