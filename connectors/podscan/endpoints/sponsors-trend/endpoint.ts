import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /sponsors/{sponsor}/trend */
export default defineEndpoint({
    meta: {
        displayName: "Get Sponsor Trend",
        summary:
            "Chart how many episodes and shows a brand sponsored over time.",
        description: "Sponsorship activity per day, week or month.",
        categories: ["podcasts", "ads"],
    },
    request: { method: "GET", path: "/sponsors/{sponsor}/trend" },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
