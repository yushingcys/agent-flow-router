import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /social/leaderboard */
export default defineEndpoint({
    meta: {
        displayName: "Rank Most-Discussed Stocks",
        summary:
            "Rank the stocks most mentioned on Reddit or r/wallstreetbets right " +
            "now.",
        description:
            "A live ranking rebuilt about every 15 minutes, with the previous " +
            "count, the AltIndex score and sentiment where known.",
        categories: ["equities", "reddit"],
    },
    request: { method: "GET", path: "/social/leaderboard" },
    input: { schema: { queryParams: zQueryParams } },
});
