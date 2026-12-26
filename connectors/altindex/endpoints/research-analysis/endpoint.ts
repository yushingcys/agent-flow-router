import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /research/analysis */
export default defineEndpoint({
    meta: {
        displayName: "Read AI Stock Analysis",
        summary:
            "Read AI-written articles that explain a company's alternative " +
            "data.",
        description:
            "Plain-text analysis from the AltIndex model, about one article a " +
            "month per company.",
        categories: ["equities"],
        notes: ["Most articles are written in the first days of a month."],
    },
    request: { method: "GET", path: "/research/analysis" },
    input: { schema: { queryParams: zQueryParams } },
});
