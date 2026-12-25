import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zMonitorPath } from "../../schema/monitors.ts";

/**
 * /monitors/{monitorId}/release - the firecrawl/monitor RELEASES anchor.
 * The run makes NO upstream call: deleting a monitor deletes the history
 * its last bill is read from, so the binding gates ownership, the success
 * marks the release, and the resource's `release` op pauses, settles and
 * deletes in that order.
 */
export default defineEndpoint({
    meta: {
        displayName: "Release Monitor",
        summary: "Stop a monitor and permanently delete it and its history.",
        description: "Release a web monitor you own: its schedule stops, " +
            "the credits of its last checks are settled, then the monitor " +
            "and its check history are deleted. To keep them and only stop " +
            "the checks use /monitors/{monitorId}/pause. Free.",
        docsUrl:
            "https://docs.firecrawl.dev/api-reference/endpoint/monitor-delete",
        categories: ["web-scraping"],
        notes: [
            "Irreversible: read any checks you still need first.",
            "A check already running finishes and is billed before the " +
            "monitor is deleted.",
        ],
    },
    endpoint: "/monitors/{monitorId}/release",
    /** The real upstream route; the resource's release op calls it. */
    request: { method: "DELETE", path: "/monitor/{monitorId}" },
    input: { schema: { pathParams: zMonitorPath } },
    timeouts: { requestMs: 30_000, runMs: 60_000 },
    usage: { model: { kind: UsageModelKind.FREE } },
    resources: {
        releases: [{ id: "firecrawl/monitor", key: "$.pathParams.monitorId" }],
    },
    lifecycle: {
        // deno-lint-ignore require-await
        start: async ({ data }) => ({
            kind: "COMPLETED",
            httpStatus: 202,
            output: {
                success: true,
                monitorId: String(data.input.pathParams?.monitorId),
                status: "release_requested",
            },
        }),
    },
});
