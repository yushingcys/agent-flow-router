import { defineEndpoint } from "@shared/core";

/** GET /charts/countries/available */
export default defineEndpoint({
    meta: {
        displayName: "List Countries with Charts",
        summary:
            "List the countries that have Apple Podcasts or Spotify chart data " +
            "now.",
        description: "Country codes and names with live chart data.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/charts/countries/available" },
});
