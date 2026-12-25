import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /topic-collections/{slug} */
export default defineEndpoint({
    meta: {
        displayName: "Get Curated Collection",
        summary: "Get a curated list of the best podcasts about one subject.",
        description:
            "One collection with its topic, description and top shows.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/topic-collections/{slug}" },
    input: { schema: { pathParams: zPathParams } },
});
