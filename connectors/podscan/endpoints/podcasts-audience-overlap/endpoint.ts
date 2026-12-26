import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /podcasts/{podcast}/audience-overlap */
export default defineEndpoint({
    meta: {
        displayName: "Find Audience Overlap",
        summary:
            "List the other podcasts a show's listeners also hear, with overlap " +
            "and lift.",
        description:
            "Behavioral overlap from a sample of real listeners: for each other " +
            "show, the shared listeners, overlap percentages, Jaccard " +
            "similarity, lift over the baseline and a confidence score. Lift " +
            "above 3 points to a non-obvious match.",
        categories: ["podcasts"],
        notes: [
            "Listener counts describe the sample, not the total audience: " +
            "compare the ratios. A show with under 10 sampled listeners returns " +
            "no results and `source.reason` insufficient_listener_data.",
        ],
    },
    request: { method: "GET", path: "/podcasts/{podcast}/audience-overlap" },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
