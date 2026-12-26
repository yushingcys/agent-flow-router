import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /entities/detail */
export default defineEndpoint({
    meta: {
        displayName: "Get Stock Profile",
        summary:
            "Get a ticker's company profile, next earnings date and social " +
            "handles.",
        description:
            "Industry, description, next earnings date where known, and the " +
            "handle AltIndex maps to the company on each platform.",
        categories: ["equities"],
        notes: [
            "A null handle means no dedicated account is mapped, not that there " +
            "is no data: mentions and sentiment are collected by keyword.",
        ],
    },
    request: { method: "GET", path: "/entities/detail" },
    input: { schema: { queryParams: zQueryParams } },
});
