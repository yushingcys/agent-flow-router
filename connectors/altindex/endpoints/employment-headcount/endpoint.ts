import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /employment/headcount */
export default defineEndpoint({
    meta: {
        displayName: "Track Company Headcount",
        summary: "Track a company's monthly employee count on LinkedIn.",
        description:
            "A directional measure of workforce size, one row a month.",
        categories: ["equities", "company-enrichment"],
        notes: [
            "It usually reads higher than the headcount a company reports in " +
            "its filings.",
        ],
    },
    request: { method: "GET", path: "/employment/headcount" },
    input: { schema: { queryParams: zQueryParams } },
});
