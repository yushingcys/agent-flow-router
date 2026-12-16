import { defineEndpoint } from "@shared/core";
import { zEstimatesReportQueryParams } from "./schema/inputs.ts";

/** GET /v2/reports/estimates — App Intelligence download and revenue estimates. */
export default defineEndpoint({
    meta: {
        displayName: "Download & Revenue Estimates",
        summary:
            "App Intelligence download and revenue estimates for iOS App Store and Google Play apps.",
        description:
            "Retrieve Appfigures App Intelligence model-based download and " +
            "net/gross revenue estimates for mobile apps across Apple App " +
            "Store and Google Play, filterable by date range, countries, and " +
            "`group_by` dimension. Useful for competitive market sizing and " +
            "pitch deck traction benchmarks.",
        docsUrl: "https://docs.appfigures.com/api/reference/v2/estimates",
        categories: ["app-stores"],
        notes: [
            "Plan-gated: requires Appfigures App Intelligence / Estimates license (returns HTTP 403 on accounts without it and settles at $0).",
        ],
    },
    endpoint: "/reports/estimates",
    request: { method: "GET", path: "/reports/estimates" },
    input: { schema: { queryParams: zEstimatesReportQueryParams } },
});
