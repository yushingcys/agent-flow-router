import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zMonitorPath } from "../../../schema/monitors.ts";

/**
 * Release a monitor, the perplexity/monitor RELEASES anchor. It pauses the
 * monitor upstream in the run, so no further run starts; the settle mark
 * then has the host settle the final window. Perplexity's
 * `DELETE /v1/monitors/{monitor_id}` is not used, because it also deletes
 * the run history that window is billed from (see the resource).
 */
export default defineEndpoint({
    meta: {
        displayName: "Release Web Monitor",
        summary: "Stop a monitor for good and give it up.",
        description: "Stop a monitor's runs and billing and remove it from " +
            "your workspace. You can no longer read, resume or run it, so " +
            "read its runs first. To stop it for a while, pause it instead.",
        docsUrl: "https://docs.perplexity.ai/docs/monitors/overview",
        categories: ["web-search", "web-scraping"],
        notes: [
            "A run already in progress finishes and is billed.",
        ],
    },
    endpoint: "/v1/monitors/{monitor_id}/release",
    request: { method: "POST", path: "/v1/monitors/{monitor_id}/pause" },
    input: { schema: { pathParams: zMonitorPath } },
    resources: {
        releases: [{
            id: "perplexity/monitor",
            key: "$.pathParams.monitor_id",
        }],
    },
    usage: { model: { kind: UsageModelKind.FREE } },
    output: {
        fromResponse: ({ data, utils }) => ({
            monitor_id: utils.json.optionalStr(data.output, "$.id") ?? null,
            status: "released",
        }),
    },
});
