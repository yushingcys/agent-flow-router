import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /identity-changes/{change} */
export default defineEndpoint({
    meta: {
        displayName: "Get ID Change",
        summary:
            "Get one podcast record merge, split or id change by its change id.",
        description:
            "What changed, before and after values, who made the change and " +
            "when.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/identity-changes/{change}" },
    input: { schema: { pathParams: zPathParams } },
});
