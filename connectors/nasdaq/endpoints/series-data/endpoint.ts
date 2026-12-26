import { defineEndpoint } from "@shared/core";
import { zSeriesPath } from "../../schema/common.ts";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /datasets/{database_code}/{dataset_code}/data.json */
export default defineEndpoint({
    meta: {
        displayName: "Get Time Series",
        summary: "Read a time series by date, frequency and transformation.",
        description: "Dated rows of one series, newest first, as arrays in " +
            "the order of `dataset_data.column_names`.",
        categories: ["financial-data", "equities"],
    },
    endpoint: "/datasets/{database_code}/{dataset_code}/data",
    request: {
        method: "GET",
        path: "/datasets/{database_code}/{dataset_code}/data.json",
    },
    input: { schema: { pathParams: zSeriesPath, queryParams: zQueryParams } },
});
