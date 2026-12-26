import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /score/forecast */
export default defineEndpoint({
    meta: {
        displayName: "Get Model Price Forecast",
        summary:
            "Get a stock's daily model-implied price and the price it was " +
            "measured against.",
        description: "`ai_price` is the AltIndex model's implied price and " +
            "`anchor_price` the reference price it used that day.",
        categories: ["equities"],
        notes: [
            "The forecast has no fixed horizon: do not present it as a 12-month " +
            "target or as analyst consensus.",
        ],
    },
    request: { method: "GET", path: "/score/forecast" },
    input: { schema: { queryParams: zQueryParams } },
});
