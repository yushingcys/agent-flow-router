import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /podcasts/{podcast}/latest/sponsor */
export default defineEndpoint({
    meta: {
        displayName: "Get Latest Sponsors",
        summary:
            "Get the sponsors of a podcast's most recent episode that had any.",
        description:
            "Who advertised on a show last: the sponsors of its most recent " +
            "sponsored episode.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/podcasts/{podcast}/latest/sponsor" },
    input: { schema: { pathParams: zPathParams } },
});
