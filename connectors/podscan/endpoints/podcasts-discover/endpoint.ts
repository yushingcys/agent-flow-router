import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /podcasts/{podcast}/discover */
export default defineEndpoint({
    meta: {
        displayName: "Find Similar Podcasts",
        summary:
            "Find podcasts like a given one in content, audience or commercial " +
            "profile.",
        description:
            "Similarity search over up to three indices, blended with your " +
            "weights, with a score per index for every result.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/podcasts/{podcast}/discover" },
    input: {
        schema: { pathParams: zPathParams, queryParams: zQueryParams },
        toRequest: ({ data }) => {
            const { indices, weights, ...rest } = data.input.queryParams ?? {};
            return {
                ...data.input,
                queryParams: {
                    ...rest,
                    ...(indices !== undefined ? { "indices[]": indices } : {}),
                    ...(weights !== undefined ? { "weights[]": weights } : {}),
                },
            };
        },
    },
});
