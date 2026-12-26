import { z } from "zod";

/**
 * Monitor API request fragments (`CreateMonitorRequest`,
 * `UpdateMonitorRequest` in https://docs.perplexity.ai/openapi.json, read
 * 2026-12-25). Optionality only (D25).
 *
 * Agent targets are not offered: a run has no price or token cap the caller
 * could state, so nothing bounds what an every-minute schedule spends.
 */

export const zMonitorPath = z.object({
    monitor_id: z.string().min(1).describe(
        "Id of a monitor you created (mon_...).",
    ),
}).strict();

export const zPage = z.object({
    limit: z.number().int().min(1).max(100).describe(
        "Entries per page, 1-100. Defaults to 20.",
    ).optional(),
    after: z.string().describe(
        "The last data[].id of the previous page, while has_more is true.",
    ).optional(),
}).strict();

const zJudge = z.strictObject({
    threshold: z.number().gt(0).max(1).describe(
        "Minimum score a finding must reach to be kept. Defaults to 0.5; " +
            "higher keeps fewer.",
    ).optional(),
});

const zDomains = (what: string) =>
    z.array(z.string()).max(20).describe(
        `${what} Up to 20 bare host names such as example.com.`,
    );

const zSearchTarget = z.strictObject({
    type: z.literal("search"),
    query: z.string().min(1).max(1000).describe("The query to run each time."),
    max_results: z.number().int().min(1).max(100).describe(
        "Most new results one run reports. Defaults to 20.",
    ).optional(),
    filters: z.strictObject({
        freshness: z.array(z.enum(["published", "updated"])).describe(
            "Which date puts a result in a run's window. Defaults to both.",
        ).optional(),
        include_domains: zDomains("Only these domains and subdomains.")
            .optional(),
        exclude_domains: zDomains("Never these domains or subdomains.")
            .optional(),
    }).optional(),
    judge: zJudge.optional(),
});

const zPageTarget = z.strictObject({
    type: z.literal("page"),
    url: z.string().max(2048).regex(
        /^https?:\/\/\S+$/,
        "must be a public http(s) URL",
    ).describe("A public page whose text to watch."),
    judge: zJudge.optional(),
});

export const zTargets = z.union([
    z.array(zSearchTarget).length(1),
    z.array(zPageTarget).min(1).max(10),
]).describe(
    "One search target (new pages for a query), or 1 to 10 page targets " +
        "(text changes at distinct URLs). Never both.",
);

export const zSchedule = z.discriminatedUnion("type", [
    z.strictObject({
        type: z.literal("interval"),
        interval: z.string().regex(/^[1-9][0-9]*[mhdw]$/).describe(
            "Whole minutes, hours, days or weeks (30m, 6h, 1d, 2w), from " +
                "1m to 31d.",
        ),
    }),
    z.strictObject({
        type: z.literal("cron"),
        cron: z.string().max(128).describe(
            "Five-field cron expression, such as 0 9 * * 1-5; runs at most " +
                "31 days apart.",
        ),
        timezone: z.string().describe("IANA timezone. Defaults to UTC.")
            .optional(),
    }),
]).describe(
    "When to run. Every run is billed, so pick the longest gap that works.",
);

export const zWebhook = z.strictObject({
    url: z.string().max(2048).regex(
        /^https:\/\/\S+$/,
        "must be a public https:// URL",
    ).describe("Your public HTTPS endpoint."),
    events: z.array(z.enum([
        "monitor.changes.detected",
        "monitor.run.completed",
        "monitor.paused",
        "monitor.created",
    ])).describe(
        "Events to send. Defaults to monitor.changes.detected and " +
            "monitor.paused.",
    ).optional(),
    secret: z.string().regex(/^whsec_[A-Za-z0-9+/]+={0,2}$/).min(38).max(94)
        .describe(
            "Standard Webhooks signing secret. Without one Perplexity " +
                "generates it and returns it once, in this response.",
        ).optional(),
});

export const zName = z.string().min(1).max(256).describe(
    "A name for the monitor.",
);
export const zGoal = z.string().max(2000).describe(
    "The changes you care about; findings are judged against it.",
);
export const zMetadata = z.record(
    z.string().min(1).max(64),
    z.string().max(512),
)
    .describe("Up to 16 key/value pairs, echoed on every webhook.");
