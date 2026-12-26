import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /iab-categories/{id} */
export default defineEndpoint({
    meta: {
        displayName: "Get IAB Category",
        summary: "Get one IAB advertising category by its id.",
        description: "A single IAB content taxonomy entry.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/iab-categories/{id}" },
    input: { schema: { pathParams: zPathParams } },
});
