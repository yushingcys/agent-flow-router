import { defineEndpoint } from "@shared/core";

/** GET /charts/countries/supported */
export default defineEndpoint({
    meta: {
        displayName: "List Supported Chart Countries",
        summary: "List every country whose podcast charts Podscan can track.",
        description:
            "Country codes and names, including countries with no chart data " +
            "right now.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/charts/countries/supported" },
});
