import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zMonitorPath } from "../../schema/monitors.ts";

/**
 * `PATCH /v2/monitor/{monitorId}` narrowed to its `status` field: paused
 * unless the caller asks for active, so a pause can be undone.
 */
const zPauseBody = z.object({
    status: z.enum(["paused", "active"]).describe(
        "paused (default) stops the schedule; active resumes it.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Pause Monitor",
        summary: "Stop a monitor's checks without losing it, or resume them.",
        description: "Pause a web monitor you own: no more checks run or " +
            "bill, while its settings and history stay. Send status active " +
            "to resume the schedule. To remove it for good use " +
            "/monitors/{monitorId}/release. Free.",
        docsUrl:
            "https://docs.firecrawl.dev/api-reference/endpoint/monitor-update",
        categories: ["web-scraping"],
        notes: ["A check already running still finishes and is billed."],
    },
    endpoint: "/monitors/{monitorId}/pause",
    request: { method: "PATCH", path: "/monitor/{monitorId}" },
    input: {
        schema: {
            pathParams: zMonitorPath,
            body: zPauseBody.extend({
                status: zPauseBody.shape.status.unwrap().default("paused"),
            }),
        },
    },
    timeouts: { requestMs: 30_000, runMs: 60_000 },
    usage: { model: { kind: UsageModelKind.FREE } },
    resources: {
        uses: [{ id: "firecrawl/monitor", key: "$.pathParams.monitorId" }],
    },
});
