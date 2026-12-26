import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /charts/{platform}/{countryCode}/{category}/movements */
export default defineEndpoint({
    meta: {
        displayName: "Get Chart Movements",
        summary: "See which podcasts moved up, down or newly entered a chart.",
        description:
            "Current rank against an earlier chart for every show, with counts " +
            "of new, rising, falling and unchanged entries.",
        categories: ["podcasts"],
        notes: [
            "Chart categories are not Podscan genres: take them from " +
            "podscan#charts/{platform}/{countryCode}/categories.",
            "Podscan keeps about three days of chart history: `period.from` " +
            "shows where the comparison really starts.",
        ],
    },
    request: {
        method: "GET",
        path: "/charts/{platform}/{countryCode}/{category}/movements",
    },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
