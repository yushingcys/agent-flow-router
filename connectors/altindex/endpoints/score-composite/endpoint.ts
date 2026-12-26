import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /score/composite */
export default defineEndpoint({
    meta: {
        displayName: "Get Daily Stock Score",
        summary:
            "Get a stock's daily alternative-data score and its four pillars " +
            "over time.",
        description:
            "The 0 to 100 AltIndex score per day with its audience, employment, " +
            "customer and fundamental pillars and a confidence value.",
        categories: ["equities"],
        notes: [
            "A null pillar had no input that day. Days without a score have no " +
            "row.",
        ],
    },
    request: { method: "GET", path: "/score/composite" },
    input: { schema: { queryParams: zQueryParams } },
});
