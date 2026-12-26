import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /score/latest */
export default defineEndpoint({
    meta: {
        displayName: "Get Latest Stock Score",
        summary:
            "Get the latest score, pillars and model price for one or more " +
            "stocks.",
        description:
            "The most recent scored day within 90 days for each ticker. Tickers " +
            "that do not resolve come back under `errors`.",
        categories: ["equities"],
    },
    request: { method: "GET", path: "/score/latest" },
    input: { schema: { queryParams: zQueryParams } },
});
