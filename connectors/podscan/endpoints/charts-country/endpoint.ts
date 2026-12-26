import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /charts/countries/{countryCode} */
export default defineEndpoint({
    meta: {
        displayName: "Get Country Charts",
        summary:
            "Get the top 10 podcasts of every Apple and Spotify category in one " +
            "country.",
        description:
            "A snapshot of all podcast charts in a market, both platforms in " +
            "one call.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/charts/countries/{countryCode}" },
    input: { schema: { pathParams: zPathParams } },
});
