import { defineEndpoint } from "@shared/core";
import { zRatingsReportQueryParams } from "./schema/inputs.ts";

/** GET /v2/reports/ratings — star-rating breakdowns and historical trends. */
export default defineEndpoint({
    meta: {
        displayName: "Ratings Report",
        summary:
            "Current and historical app store star ratings (1-5 star breakdown, totals, averages) by app, country, or date.",
        description:
            "Fetch current and historical App Store and Google Play rating " +
            "metrics from Appfigures (`GET /v2/reports/ratings`): 1-to-5 star " +
            "counts, new ratings, cumulative totals, and average scores, " +
            "grouped by product, country, date, or store.",
        docsUrl: "https://docs.appfigures.com/api/reference/v2/ratings",
        categories: ["app-stores"],
        notes: [
            "Querying ratings for competitor apps not owned by the account requires the Public Data API add-on.",
        ],
    },
    endpoint: "/reports/ratings",
    request: { method: "GET", path: "/reports/ratings" },
    input: { schema: { queryParams: zRatingsReportQueryParams } },
});
