import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zMonitorPath, zPage } from "../../../schema/monitors.ts";

/** `GET /v1/monitors/{monitor_id}/runs`. */
export default defineEndpoint({
    meta: {
        displayName: "List Web Monitor Runs",
        summary: "List a monitor's runs with what each one found.",
        description:
            "List one of your monitor's runs, newest first, each with its status, the changes it kept (new search results, or page diffs), pages it could not read, and its cost. Page with limit and after while has_more is true.",
        docsUrl: "https://docs.perplexity.ai/api-reference/monitors-runs-get",
        categories: ["web-search", "web-scraping"],
        notes: [
            "Runs are kept for 90 days.",
        ],
    },
    request: { method: "GET", path: "/v1/monitors/{monitor_id}/runs" },
    input: { schema: { pathParams: zMonitorPath, queryParams: zPage } },
    resources: {
        reads: [{ id: "perplexity/monitor", key: "$.pathParams.monitor_id" }],
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
