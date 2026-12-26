import { defineEndpoint } from "@shared/core";
import { zSeriesPath } from "../../schema/common.ts";

/** GET /datasets/{database_code}/{dataset_code}/metadata.json */
export default defineEndpoint({
    meta: {
        displayName: "Describe Time Series",
        summary: "Get a time series' name, columns, frequency and date range.",
        description: "Also says whether the series is premium and when it " +
            "was last refreshed.",
        categories: ["financial-data", "equities"],
    },
    endpoint: "/datasets/{database_code}/{dataset_code}/metadata",
    request: {
        method: "GET",
        path: "/datasets/{database_code}/{dataset_code}/metadata.json",
    },
    input: { schema: { pathParams: zSeriesPath } },
});
