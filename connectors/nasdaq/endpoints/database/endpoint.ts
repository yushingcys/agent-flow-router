import { z } from "zod";
import { defineEndpoint } from "@shared/core";
import { zDatabaseCode } from "../../schema/common.ts";

/** GET /databases/{database_code}.json */
export default defineEndpoint({
    meta: {
        displayName: "Describe Database",
        summary: "Get what a time-series database covers and how big it is.",
        description: "Name, description, number of series and whether the " +
            "database is premium.",
        categories: ["financial-data", "equities"],
    },
    endpoint: "/databases/{database_code}",
    request: { method: "GET", path: "/databases/{database_code}.json" },
    input: {
        schema: {
            pathParams: z.strictObject({ database_code: zDatabaseCode }),
        },
    },
});
