import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /podcasts/{podcast}/latest/guest */
export default defineEndpoint({
    meta: {
        displayName: "Get Latest Guests",
        summary:
            "Get the guests of a podcast's most recent episode that had any.",
        description:
            "Who a show interviewed last: the guests of its most recent episode " +
            "with guests.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/podcasts/{podcast}/latest/guest" },
    input: { schema: { pathParams: zPathParams } },
});
