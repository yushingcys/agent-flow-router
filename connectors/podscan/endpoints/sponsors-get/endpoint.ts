import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /sponsors/{sponsor} */
export default defineEndpoint({
    meta: {
        displayName: "Get Podcast Sponsor",
        summary:
            "Get a podcast sponsor's profile: shows, episodes, reach and " +
            "co-sponsors.",
        description:
            "Totals, co-sponsors and appearance history of one advertiser.",
        categories: ["podcasts", "ads"],
    },
    request: { method: "GET", path: "/sponsors/{sponsor}" },
    input: { schema: { pathParams: zPathParams } },
});
