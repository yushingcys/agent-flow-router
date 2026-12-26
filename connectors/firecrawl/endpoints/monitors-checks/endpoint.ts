import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zMonitorPath } from "../../schema/monitors.ts";

/** `GET /v2/monitor/{monitorId}/checks` - a monitor's check history. */
export default defineEndpoint({
    meta: {
        displayName: "List Monitor Checks",
        summary: "List a monitor's checks, newest first, with their results.",
        description: "List the checks a monitor you own has run, newest " +
            "first: status, trigger, times, page counts (same, changed, " +
            "new, removed, error) and `actualCredits`, what each one cost. " +
            "Read one with /monitors/{monitorId}/checks/{checkId} for the " +
            "changes themselves. Free.",
        docsUrl:
            "https://docs.firecrawl.dev/api-reference/endpoint/monitor-checks-list",
        categories: ["web-scraping"],
        notes: [
            "skipped_overlap means the previous check was still running; " +
            "skipped checks cost nothing.",
        ],
    },
    endpoint: "/monitors/{monitorId}/checks",
    request: { method: "GET", path: "/monitor/{monitorId}/checks" },
    input: {
        schema: {
            pathParams: zMonitorPath,
            queryParams: z.object({
                limit: z.number().int().min(1).max(100).describe(
                    "Checks per page (1-100, default 25).",
                ).optional(),
                offset: z.number().int().min(0).describe(
                    "Checks to skip (default 0).",
                ).optional(),
                status: z.enum([
                    "queued",
                    "running",
                    "completed",
                    "failed",
                    "partial",
                    "skipped_overlap",
                    "skipped_no_credits",
                ]).describe("Only checks with this status.").optional(),
            }).strict(),
        },
    },
    timeouts: { requestMs: 30_000, runMs: 60_000 },
    usage: { model: { kind: UsageModelKind.FREE } },
    resources: {
        reads: [{ id: "firecrawl/monitor", key: "$.pathParams.monitorId" }],
    },
});
