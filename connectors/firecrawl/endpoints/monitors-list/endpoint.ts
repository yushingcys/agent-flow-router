import { defineEndpoint, UsageModelKind } from "@shared/core";

/**
 * List YOUR monitors, served entirely from the ownership window - never
 * `GET /v2/monitor`, which lists every monitor on the shared account.
 */
export default defineEndpoint({
    meta: {
        displayName: "List Your Monitors",
        summary: "List the web monitors you own (id, name, schedule).",
        description: "List the web monitors this workspace owns: each one's " +
            "`monitorId`, name, cron schedule and timezone. Read " +
            "/monitors/{monitorId} for its status, next run and last " +
            "result. Free.",
        docsUrl:
            "https://docs.firecrawl.dev/api-reference/endpoint/monitor-list",
        categories: ["web-scraping"],
    },
    endpoint: "/monitors/list",
    request: { method: "GET", path: "/monitor" },
    timeouts: { requestMs: 30_000, runMs: 60_000 },
    usage: { model: { kind: UsageModelKind.FREE } },
    resources: { reads: [{ id: "firecrawl/monitor" }] },
    lifecycle: {
        start: async ({ utils }) => {
            const rows = await utils.resources.owned({
                resource: "firecrawl/monitor",
            });
            const monitors = rows.map((row) => ({
                monitorId: row.externalId,
                ...(row.data as Record<string, string>),
            }));
            return {
                kind: "COMPLETED",
                httpStatus: 200,
                output: { count: monitors.length, monitors },
            };
        },
    },
});
