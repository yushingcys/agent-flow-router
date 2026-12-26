import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /charts/{platform}/{countryCode}/categories */
export default defineEndpoint({
    meta: {
        displayName: "List Chart Categories",
        summary:
            "List the chart categories Apple Podcasts or Spotify ranks in a " +
            "country.",
        description:
            "The category slugs the other chart endpoints take. Apple " +
            "categories have subcategories.",
        categories: ["podcasts"],
    },
    request: {
        method: "GET",
        path: "/charts/{platform}/{countryCode}/categories",
    },
    input: { schema: { pathParams: zPathParams } },
});
