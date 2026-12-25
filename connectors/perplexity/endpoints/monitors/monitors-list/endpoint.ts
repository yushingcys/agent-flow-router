import { defineEndpoint, UsageModelKind } from "@shared/core";

/**
 * List YOUR monitors, served entirely from the ownership window - never
 * Perplexity's `GET /v1/monitors`, which lists every tenant of the pooled
 * API Group.
 */
export default defineEndpoint({
    meta: {
        displayName: "List Your Web Monitors",
        summary: "List the monitors you own (id, name, target type).",
        description: "List the monitors this workspace created and has not " +
            "released: each one's `monitor_id`, name and target type " +
            "(search or page). Use /v1/monitors/{monitor_id} for a monitor's " +
            "live status, schedule and last run.",
        docsUrl: "https://docs.perplexity.ai/docs/monitors/overview",
        categories: ["web-search", "web-scraping"],
    },
    endpoint: "/v1/monitors/list",
    request: { method: "GET", path: "/v1/monitors" },
    resources: { reads: [{ id: "perplexity/monitor" }] },
    usage: { model: { kind: UsageModelKind.FREE } },
    lifecycle: {
        start: async ({ utils }) => {
            const rows = await utils.resources.owned({
                resource: "perplexity/monitor",
            });
            const monitors = rows.map((row) => ({
                monitor_id: row.externalId,
                ...(typeof row.data === "object" && row.data !== null &&
                        !Array.isArray(row.data)
                    ? row.data
                    : {}),
            }));
            return {
                kind: "COMPLETED",
                httpStatus: 200,
                output: { count: monitors.length, monitors },
            };
        },
    },
});
