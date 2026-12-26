import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zMonitorPath } from "../../schema/monitors.ts";

/** `GET /v2/monitor/{monitorId}/checks/{checkId}` - one check, page by
 *  page. Its `next` url needs the engine's credential, so it is passed
 *  through and `skip` is how the caller follows it (as on /crawl/{id}). */
export default defineEndpoint({
    meta: {
        displayName: "Get Monitor Check",
        summary: "Read what one monitor check found, page by page, with diffs.",
        description: "Read one check of a monitor you own: its status, " +
            "page counts and credits, and a page of `data.pages`, each with " +
            "its url, status (same, new, changed, removed, error), diff, " +
            "structured snapshot and the judge's verdict against the " +
            "monitor's goal. Filter with status=changed to read only what " +
            "moved. Free.",
        docsUrl:
            "https://docs.firecrawl.dev/api-reference/endpoint/monitor-check-get",
        categories: ["web-scraping"],
        notes: [
            "When `next` is present there are more pages: call again with " +
            "the `skip` value it carries.",
        ],
    },
    endpoint: "/monitors/{monitorId}/checks/{checkId}",
    request: { method: "GET", path: "/monitor/{monitorId}/checks/{checkId}" },
    input: {
        schema: {
            pathParams: zMonitorPath.extend({
                checkId: z.uuid().describe(
                    "The id of one of the monitor's checks.",
                ),
            }),
            queryParams: z.object({
                limit: z.number().int().min(1).max(100).describe(
                    "Page results per call (1-100, default 25).",
                ).optional(),
                skip: z.number().int().min(0).describe(
                    "Page results to skip (default 0).",
                ).optional(),
                status: z.enum(["same", "new", "changed", "removed", "error"])
                    .describe("Only pages with this status.").optional(),
            }).strict(),
        },
    },
    timeouts: { requestMs: 30_000, runMs: 60_000 },
    usage: { model: { kind: UsageModelKind.FREE } },
    resources: {
        reads: [{ id: "firecrawl/monitor", key: "$.pathParams.monitorId" }],
    },
});
