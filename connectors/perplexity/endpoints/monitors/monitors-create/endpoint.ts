import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";
import {
    zGoal,
    zMetadata,
    zName,
    zSchedule,
    zTargets,
    zWebhook,
} from "../../../schema/monitors.ts";

/**
 * `POST /v1/monitors` - create a monitor, the perplexity/monitor CREATES
 * anchor. Creating is free; every run then bills through the resource. The
 * run id is the Idempotency-Key, so a retried create returns the same
 * monitor instead of leaving a second one running.
 */
export const zCreateMonitorBody = z.strictObject({
    name: zName,
    targets: zTargets,
    schedule: zSchedule,
    goal: zGoal.optional(),
    webhook: zWebhook.optional(),
    metadata: zMetadata.optional(),
    allow_backfill: z.boolean().describe(
        "Search only: the first run reports the best matches of any age. " +
            "Defaults to false.",
    ).optional(),
});

export default defineEndpoint({
    meta: {
        displayName: "Create Web Monitor",
        summary:
            "Schedule a web search or page check that reports what is new.",
        description: "Create a monitor that runs on a schedule and records " +
            "what changed: new pages for a search query, or text changes on " +
            "up to 10 URLs. Say in goal which changes matter. The first run " +
            "starts at once (a page monitor's first run saves the baseline " +
            "and reports nothing). Read findings with " +
            "/v1/monitors/{monitor_id}/runs, or send them to your webhook.",
        docsUrl:
            "https://docs.perplexity.ai/api-reference/monitors-create-post",
        categories: ["web-search", "web-scraping"],
        notes: [
            "This call is free, but the monitor SPENDS MONEY until it is " +
            "paused or released: $0.001 per succeeded search run, or per page " +
            "fetched by a succeeded page run.",
            "A generated webhook.secret is returned only here - store it.",
        ],
    },
    request: { method: "POST", path: "/v1/monitors" },
    input: { schema: { body: zCreateMonitorBody } },
    resources: {
        provisions: [{
            id: "perplexity/monitor",
            /** A 2xx with no readable id is never "nothing provisioned" for
             *  a monitor that keeps billing - the throw is the host's
             *  alarm. */
            seed: ({ data, utils }) => {
                const $ = utils.json;
                const id = $.optionalStr(data.output, "$.id");
                if (id === undefined || id === "") {
                    throw new Error(
                        "perplexity returned success but no monitor id",
                    );
                }
                const name = $.optionalStr(data.output, "$.name") ??
                    $.str(data.input.body ?? {}, "$.name");
                return {
                    resource: "perplexity/monitor",
                    externalId: id,
                    identifier: name,
                    data: {
                        name,
                        target_type: $.str(
                            data.input.body ?? {},
                            "$.targets[0].type",
                        ),
                    },
                };
            },
        }],
    },
    usage: { model: { kind: UsageModelKind.FREE } },
    lifecycle: {
        start: async ({ data, utils }) => {
            const res = await utils.http({
                method: "POST",
                path: "/v1/monitors",
                headers: { "Idempotency-Key": data.run.runId + ":monitor" },
                body: data.input.body ?? {},
            });
            return {
                kind: "COMPLETED",
                httpStatus: res.status,
                output: res.body,
            };
        },
    },
});
