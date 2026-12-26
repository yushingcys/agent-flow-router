import { defineEndpoint } from "@shared/core";
import { zTablePath } from "../../schema/common.ts";

/** GET /datatables/{publisher}/{table}/metadata.json */
export default defineEndpoint({
    meta: {
        displayName: "Describe Table",
        summary: "Get a table's columns, filterable columns and primary key.",
        description: "Also says whether the table is premium and when it was " +
            "last refreshed.",
        categories: ["financial-data", "equities"],
    },
    endpoint: "/datatables/{publisher}/{table}/metadata",
    request: {
        method: "GET",
        path: "/datatables/{publisher}/{table}/metadata.json",
    },
    input: { schema: { pathParams: zTablePath } },
});
