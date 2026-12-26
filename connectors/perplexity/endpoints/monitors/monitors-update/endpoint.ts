import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";
import {
    zGoal,
    zMetadata,
    zMonitorPath,
    zName,
    zSchedule,
    zTargets,
    zWebhook,
} from "../../../schema/monitors.ts";

/** `PATCH /v1/monitors/{monitor_id}` - replace the fields you send. */
export default defineEndpoint({
    meta: {
        displayName: "Update Web Monitor",
        summary: "Change a monitor's name, goal, targets, schedule or webhook.",
        description: "Replace any of a monitor's name, goal, targets, " +
            "schedule, webhook or metadata; fields you leave out stay as " +
            "they are, and null clears goal, webhook or metadata. Run " +
            "history and page baselines are kept. A new schedule applies at " +
            "once.",
        docsUrl:
            "https://docs.perplexity.ai/api-reference/monitors-update-patch",
        categories: ["web-search", "web-scraping"],
        notes: [
            "Each field is replaced whole: send every target or webhook " +
            "option you want to keep.",
            "A new webhook.secret rotates; the old one also signs for 24 " +
            "hours.",
        ],
    },
    endpoint: "/v1/monitors/{monitor_id}/update",
    request: { method: "PATCH", path: "/v1/monitors/{monitor_id}" },
    input: {
        schema: {
            pathParams: zMonitorPath,
            body: z.strictObject({
                name: zName.optional(),
                goal: zGoal.nullable().optional(),
                targets: zTargets.optional(),
                schedule: zSchedule.optional(),
                webhook: zWebhook.nullable().optional(),
                metadata: zMetadata.nullable().optional(),
            }),
        },
    },
    resources: {
        updates: [{ id: "perplexity/monitor", key: "$.pathParams.monitor_id" }],
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
