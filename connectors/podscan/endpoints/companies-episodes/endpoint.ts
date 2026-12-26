import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /companies/{company}/episodes */
export default defineEndpoint({
    meta: {
        displayName: "List Company Mentions",
        summary: "List podcast episodes that mention a public company, with " +
            "sentiment and context.",
        description:
            "One row per episode, newest first: how central the company was, " +
            "sentiment, detection confidence and what was said about it. " +
            "Mentions inside ad reads are never included.",
        categories: ["podcasts", "equities"],
    },
    request: { method: "GET", path: "/companies/{company}/episodes" },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
