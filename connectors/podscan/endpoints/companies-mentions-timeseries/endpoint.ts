import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /companies/{company}/mentions/timeseries */
export default defineEndpoint({
    meta: {
        displayName: "Get Company Mention Trend",
        summary: "Get daily counts of podcast mentions of a public company.",
        description:
            "Mentions and distinct episodes per day by publish date, 90 days by " +
            "default.",
        categories: ["podcasts", "equities"],
        notes: [
            "The last few days are provisional: late transcripts are added to " +
            "their original publish dates.",
        ],
    },
    request: {
        method: "GET",
        path: "/companies/{company}/mentions/timeseries",
    },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
