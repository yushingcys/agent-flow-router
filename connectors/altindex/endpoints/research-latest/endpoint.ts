import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /research/latest */
export default defineEndpoint({
    meta: {
        displayName: "Get Latest Stock Events",
        summary: "Get the most recent detected events for one or more stocks.",
        description:
            "The newest events from the last 180 days for each ticker. Tickers " +
            "that do not resolve come back under `errors`.",
        categories: ["equities", "company-news"],
        notes: ["The fields of a row depend on its `type`."],
    },
    request: { method: "GET", path: "/research/latest" },
    input: { schema: { queryParams: zQueryParams } },
});
