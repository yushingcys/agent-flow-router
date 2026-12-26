import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import {
    zProfileId,
    zProxyCountry,
    zSessionId,
} from "../../../schema/common.ts";

/**
 * `POST /runs` - one agent turn. A run without `sessionId` opens a session,
 * the browseruse/agent-session CREATES anchor; one with it continues a
 * session you own.
 *
 * WHAT THE RUN BILLS: `totalCostUsd`, which is the run's model and search
 * charges only. Its browser time and proxy traffic outlive the run and are
 * the session's own meter (resources/agent-session). Model charges settle
 * up to about 90 seconds after a run ends, so the run waits that long
 * before it reads the figure and completes.
 *
 * `maxCostUsd` is a SESSION budget upstream: a new value replaces the old
 * one and past spending counts against it. Here it bounds this run, so a
 * follow-up sends what the session has already spent plus the caller's
 * figure.
 *
 * A failed or cancelled run has still spent money, so it completes as a 200
 * with its `status` and `error`.
 */
export const zRunBody = z.object({
    task: z.string().min(1).describe(
        "What the agent should do, in plain words. Name the site, the " +
            "steps that matter and what to return.",
    ),
    maxCostUsd: z.number().gt(0).max(25).describe(
        "The most this run may spend on the model and search, in dollars. " +
            "The run stops when it gets there. Most tasks need less than 1.",
    ).optional(),
    sessionId: zSessionId.describe(
        "Continue one of YOUR agent sessions: the agent remembers the " +
            "conversation, and the same browser page when it is still open.",
    ).optional(),
    outputSchema: z.record(z.string(), z.json()).describe(
        "A JSON Schema for the answer; it comes back as data in `output`.",
    ).optional(),
    model: z.enum([
        "mimo-v2.6-pro",
        "mimo-v2.6-flash",
        "deepseek-v4.1-flash",
        "glm-5.2",
        "grok-4.5",
        "grok-4.6",
        "glm-5.3-flash",
        "kimi-k3",
        "minimax-m3",
        "claude-opus-4.7",
        "claude-opus-4.8",
        "claude-opus-5",
        "claude-opus-5-5",
        "claude-fable-5",
        "claude-sonnet-5",
        "claude-sonnet-5-5",
        "gpt-5.5",
        "gpt-5.6",
        "gpt-6-astra",
        "gpt-6-sol",
        "gpt-6.2-astra",
        "gpt-6.2-sol",
        "gpt-6.1-sol",
        "gpt-6.1-terra",
        "gpt-6-luna",
        "gpt-5.6-sol",
        "gpt-5.6-terra",
        "gpt-5.6-luna",
        "gemini-3.6-flash",
        "gemini-3.5-flash",
        "gemini-3.1-pro",
        "gemini-3-flash",
        "bu-ultrafast",
        "bu-fast",
        "bu-4.0-mini",
        "bu-4.0",
        "bu-4.0-pro",
    ]).describe(
        "The model that drives the browser. Default is Browser Use's own " +
            "bu-4.0; bu-fast and bu-ultrafast trade care for speed.",
    ).optional(),
    keepAlive: z.number().int().min(120).max(14_400).describe(
        "Seconds the browser stays open after this run, so that a " +
            "follow-up finds the same page. Billed as browser time. " +
            "Default 120.",
    ).optional(),
    browserSettings: z.object({
        profileId: zProfileId.optional(),
        proxyCountryCode: zProxyCountry.optional(),
        screenWidth: z.number().int().min(320).max(6144).describe(
            "Browser width in pixels.",
        ).optional(),
        screenHeight: z.number().int().min(320).max(3456).describe(
            "Browser height in pixels.",
        ).optional(),
    }).strict().describe(
        "Applies when the run opens a browser; a follow-up without it keeps " +
            "the session's.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Run Browser Agent",
        summary:
            "Give an AI agent a task and it does it in a real browser, then reports back.",
        description: "Describe a task in plain words and an AI agent carries " +
            "it out in a stealth cloud browser: it opens sites, logs in " +
            "with a saved profile, clicks, types, reads and answers in " +
            "text, or in JSON when you give a schema. The run stays RUNNING " +
            "while the agent works. Send the returned `sessionId` with the " +
            "next task to continue the conversation.",
        docsUrl: "https://docs.browser-use.com/cloud/agent/quickstart",
        categories: ["browser-automation", "agents"],
        notes: [
            "Costs what the model used, up to `maxCostUsd`. Browser time " +
            "($0.06 an hour) and proxy traffic ($5 per GB) are charged to " +
            "the session, daily and when you release it.",
            "The result arrives about 90 seconds after the agent finishes: " +
            "that is how long its cost takes to settle.",
            "Check `status`: completed, failed or cancelled. A failed run is " +
            "still a 200 and still costs what it used.",
            "Never put a password in the task. Log in once with a browser " +
            "you drive and save it in a profile.",
        ],
    },
    endpoint: "/agent/run",
    request: { method: "POST", path: "/api/v4/runs" },
    input: {
        schema: { body: zRunBody.required({ maxCostUsd: true }) },
    },
    timeouts: { requestMs: 60_000, pollMs: 5_000, runMs: 14_400_000 },
    resources: {
        provisions: [{
            id: "browseruse/agent-session",
            /** Only a run that opened its session provisions one. */
            seed: ({ data, utils }) => {
                if (
                    utils.json.optionalGet(
                        data.input.body ?? {},
                        "$.sessionId",
                    ) !== undefined
                ) return null;
                return {
                    resource: "browseruse/agent-session",
                    externalId: utils.json.str(data.output, "$.sessionId"),
                    identifier: utils.json.str(data.input.body ?? {}, "$.task")
                        .slice(0, 80),
                    data: {
                        task: utils.json.str(data.input.body ?? {}, "$.task")
                            .slice(0, 200),
                        openedAt: utils.json.str(data.output, "$.createdAt"),
                    },
                };
            },
        }],
        /** Keyless: both ids are optional, so start checks them itself. */
        reads: [
            { id: "browseruse/agent-session" },
            { id: "browseruse/browser-profile" },
        ],
    },
    lifecycle: {
        start: async ({ data, utils }) => {
            const $ = utils.json;
            const body = data.input.body!;
            const wanted = [
                ["browseruse/agent-session", body.sessionId],
                [
                    "browseruse/browser-profile",
                    body.browserSettings?.profileId,
                ],
            ];
            for (const [resource, externalId] of wanted) {
                if (externalId === undefined) continue;
                const rows = await utils.resources.owned({
                    resource: String(resource),
                    externalId,
                });
                if (rows.length === 0) {
                    return {
                        kind: "COMPLETED",
                        httpStatus: 404,
                        output: {
                            detail: "resource " + resource + ' "' +
                                externalId + '" is not owned by this workspace',
                        },
                    };
                }
            }
            let budget = body.maxCostUsd;
            if (body.sessionId !== undefined) {
                const spent = await utils.http({
                    method: "GET",
                    path: "/api/v4/sessions/" +
                        encodeURIComponent(body.sessionId) + "/cost",
                });
                if (spent.status < 200 || spent.status >= 300) {
                    return {
                        kind: "COMPLETED",
                        httpStatus: spent.status,
                        output: spent.body,
                    };
                }
                budget += Number($.get(spent.body, "$.llmCostUsd")) +
                    Number($.get(spent.body, "$.searchCostUsd"));
            }
            const res = await utils.request({
                body: { ...body, maxCostUsd: budget },
            });
            if (res.status < 200 || res.status >= 300) {
                return {
                    kind: "COMPLETED",
                    httpStatus: res.status,
                    output: res.body,
                };
            }
            return {
                kind: "RUNNING",
                state: { externalRunId: $.str(res.body, "$.id") },
            };
        },
        poll: async ({ data, utils }) => {
            const $ = utils.json;
            const state = data.lifecycle.state;
            const path = "/api/v4/runs/" +
                encodeURIComponent(String(state.externalRunId));
            if (state.stage !== "settling") {
                const now = await utils.http({
                    method: "GET",
                    path: path + "/status",
                });
                if (now.status === 429 || now.status >= 500) {
                    // the status read failed, not the run
                    return { kind: "RUNNING", pollAfterMs: 15_000 };
                }
                if (now.status < 200 || now.status >= 300) {
                    return {
                        kind: "COMPLETED",
                        httpStatus: now.status,
                        output: now.body,
                    };
                }
                const status = $.str(now.body, "$.status");
                return ["completed", "failed", "cancelled"].includes(status)
                    ? {
                        kind: "RUNNING",
                        state: {
                            externalRunId: state.externalRunId,
                            stage: "settling",
                        },
                        pollAfterMs: 90_000,
                    }
                    : { kind: "RUNNING" };
            }
            const run = await utils.http({ method: "GET", path });
            if (run.status < 200 || run.status >= 300) {
                throw new Error(
                    "Browser Use run read failed with HTTP " + run.status,
                );
            }
            const cost = Number($.get(run.body, "$.totalCostUsd"));
            if (!Number.isFinite(cost)) {
                throw new Error("Browser Use run has no readable cost");
            }
            const error = $.optionalGet(run.body, "$.error") ?? null;
            return {
                kind: "COMPLETED",
                httpStatus: 200,
                output: {
                    runId: $.str(run.body, "$.id"),
                    sessionId: $.str(run.body, "$.sessionId"),
                    status: $.str(run.body, "$.status"),
                    result: $.optionalGet(run.body, "$.result") ?? null,
                    output: $.optionalGet(run.body, "$.output") ?? null,
                    // this one failure names our balance and a payment link
                    error: typeof error === "string" &&
                            error.startsWith("Out of credits")
                        ? "Browser Use stopped the run: not available right now"
                        : error,
                    model: $.optionalGet(run.body, "$.model") ?? null,
                    createdAt: $.str(run.body, "$.createdAt"),
                },
                state: {
                    externalRunId: state.externalRunId,
                    stage: "settled",
                    data: { cost },
                },
            };
        },
        /** Cancel, wait out the cost settling, and bill what was used. */
        stop: async ({ data, utils }) => {
            const $ = utils.json;
            const runId = data.lifecycle.state.externalRunId;
            if (runId === undefined) return;
            const path = "/api/v4/runs/" + encodeURIComponent(runId);
            await utils.http({ method: "POST", path: path + "/cancel" });
            for (let i = 0; i < 3; i++) await utils.sleep(30_000);
            const run = await utils.http({ method: "GET", path });
            const status = $.optionalStr(run.body, "$.status") ?? "";
            const cost = Number($.optionalGet(run.body, "$.totalCostUsd"));
            if (
                !["completed", "failed", "cancelled"].includes(status) ||
                !Number.isFinite(cost)
            ) {
                return {
                    kind: "UNRESOLVED",
                    reason: "Browser Use run " + runId + " has not stopped yet",
                };
            }
            return {
                kind: "COMPLETED",
                httpStatus: 200,
                output: {
                    runId,
                    sessionId: $.str(run.body, "$.sessionId"),
                    status,
                    result: $.optionalGet(run.body, "$.result") ?? null,
                    createdAt: $.str(run.body, "$.createdAt"),
                },
                state: {
                    externalRunId: runId,
                    stage: "settled",
                    data: { cost },
                },
            };
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "model and search cost",
            description: "at cost, counted in millionths of a dollar",
            // the engine rounds a quantity up to a whole number, so the
            // count is in the vendor's own six decimals
            consumes: { credit: "default", amount: 0.000001 },
        },
        /** The caller's own cap: the most the run can cost. */
        estimate: ({ data }) => ({
            counts: { CREDIT: Math.round(1e6 * data.input.body.maxCostUsd) },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                CREDIT: Math.round(
                    1e6 *
                        utils.json.num(
                            data.lifecycle?.state ?? null,
                            "$.data.cost",
                        ),
                ),
            },
        }),
    },
});
