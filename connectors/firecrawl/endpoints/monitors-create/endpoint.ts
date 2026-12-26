import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zMonitorBody } from "../../schema/monitors.ts";

/**
 * `POST /v2/monitor` - the firecrawl/monitor resource's CREATES anchor. The
 * call is free; the monitor bills the credits of every check it runs,
 * through the resource, until it is paused or released.
 */
export default defineEndpoint({
    meta: {
        displayName: "Create Web Monitor",
        summary:
            "Watch pages, a whole site or web searches on a schedule and get told what changed.",
        description: "Create a recurring check over known pages, a whole " +
            "site, or web searches, on a cron or plain-language schedule " +
            "(at most every 5 minutes). Each check diffs what it finds " +
            "against the last one; with a `goal`, an AI judge keeps only " +
            "the changes that matter. Results arrive by webhook or email, " +
            "or read them with /monitors/{monitorId}/checks. The returned " +
            "`data.id` is the monitorId of every other monitor endpoint, " +
            "and `data.estimatedCreditsPerMonth` is Firecrawl's upper bound " +
            "on what the schedule will cost.",
        docsUrl:
            "https://docs.firecrawl.dev/api-reference/endpoint/monitor-create",
        categories: ["web-scraping"],
        notes: [
            "This call is free, but the monitor SPENDS CREDITS on every " +
            "check until it is paused or released: 1 per page scraped or " +
            "crawled, 2 per 10 search results, 1 per change judged, plus " +
            "any scrape option costs. Usage is settled daily (UTC).",
            "schedule takes either cron or text, not both.",
            "A search target needs a goal, unless judgeEnabled is false.",
        ],
    },
    endpoint: "/monitors/create",
    request: { method: "POST", path: "/monitor" },
    input: {
        schema: {
            // The daily settle reads the checks of the day before: a one-day
            // history could be gone by then.
            body: zMonitorBody.extend({
                retentionDays: zMonitorBody.shape.retentionDays.unwrap().min(2)
                    .optional(),
            }),
        },
    },
    timeouts: { requestMs: 60_000, runMs: 70_000 },
    usage: { model: { kind: UsageModelKind.FREE } },
    resources: {
        provisions: [{
            id: "firecrawl/monitor",
            /** A 2xx with no id is never "nothing provisioned" for a
             *  metered resource - the throw is the host's alarm. */
            seed: ({ data, utils }) => {
                const $ = utils.json;
                const id = $.optionalStr(data.output, "$.data.id");
                if (id === undefined) {
                    throw new Error(
                        "firecrawl returned success but no monitor id",
                    );
                }
                const name = $.str(data.input.body ?? {}, "$.name");
                const cron = $.optionalStr(
                    data.output,
                    "$.data.schedule.cron",
                );
                const timezone = $.optionalStr(
                    data.output,
                    "$.data.schedule.timezone",
                );
                return {
                    resource: "firecrawl/monitor",
                    externalId: id,
                    identifier: name,
                    data: {
                        name,
                        ...(cron !== undefined ? { cron } : {}),
                        ...(timezone !== undefined ? { timezone } : {}),
                    },
                };
            },
        }],
    },
});
