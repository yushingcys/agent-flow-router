import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /entities/search */
export default defineEndpoint({
    meta: {
        displayName: "Search Covered Stocks",
        summary: "Find covered stocks, ETFs and crypto by name or ticker.",
        description:
            "Resolve a company name to the ticker every other AltIndex endpoint " +
            "takes, or omit query to page the whole covered universe of about " +
            "3,000.",
        categories: ["equities"],
    },
    request: { method: "GET", path: "/entities/search" },
    input: { schema: { queryParams: zQueryParams } },
});
