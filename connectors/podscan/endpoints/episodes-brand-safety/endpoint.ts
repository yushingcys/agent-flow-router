import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /episodes/{episode}/brand-safety */
export default defineEndpoint({
    meta: {
        displayName: "Rate Episode Brand Safety",
        summary:
            "Rate one episode's advertiser risk across the 12 GARM categories.",
        description:
            "Overall GARM risk level and advertiser recommendation, then every " +
            "category with its reasoning and transcript evidence.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/episodes/{episode}/brand-safety" },
    input: { schema: { pathParams: zPathParams } },
});
