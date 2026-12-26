import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /entities/{entityId}/similar */
export default defineEndpoint({
    meta: {
        displayName: "Find Similar People or Brands",
        summary:
            "Find people or brands with a podcast footprint like a given one's.",
        description:
            "Similarity from shared episodes, roles and profile. Useful for " +
            "finding the next guest or sponsor.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/entities/{entityId}/similar" },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
