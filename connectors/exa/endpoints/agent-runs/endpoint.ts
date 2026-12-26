import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zExaAgentRunBody } from "./schema/inputs.ts";

/**
 * Exa `POST /agent/runs` — asynchronous multi-step web research,
 * list-building, and enrichment agent (`POST /agent/runs` -> poll
 * `GET /agent/runs/{id}` -> cancel `POST /agent/runs/{id}/cancel`).
 *
 * Metered in $0.001 (1 millidollar) units against Exa's `US dollars` pool;
 * `estimate` promises the fixed-effort rate ($0.012-$1.00) or the metered
 * `budget.maxCostDollars` ceiling ($5 default for `auto`, $20 for `ultra`),
 * and `provider.ts`'s `consolidate` settles the exact USD charge from
 * `costDollars.total`.
 */
export default defineEndpoint({
    meta: {
        displayName: "Run Research Agent",
        summary:
            "Run a web research agent that returns cited, schema-shaped results.",
        description: "Launch an asynchronous Exa research agent that plans " +
            "multi-step web searches, inspects and cross-checks pages, and " +
            "returns prose (`output.text`) or validated structured JSON " +
            "(`output.structured`) with field-level citations and " +
            "confidence scores (`output.grounding`). Choose a predictable " +
            "fixed-effort tier (`minimal` $0.012, `low` $0.025, `medium` " +
            "$0.10, `high` $0.50, `xhigh` $1.00) or let `auto` / `ultra` " +
            "scale dynamically up to `budget.maxCostDollars`.",
        docsUrl: "https://exa.ai/docs/reference/agent-api/create-a-run",
        categories: ["agents", "web-search"],
        notes: [
            "Pick a fixed effort ('minimal' $0.012, 'low' $0.025, 'medium' $0.10) or set budget.maxCostDollars on 'auto' (vendor default ceiling $5) to cap pre-run credit holds.",
            "Do not add custom citation fields inside outputSchema; Exa populates field-level citations in output.grounding automatically.",
        ],
    },
    request: { method: "POST", path: "/agent/runs" },
    timeouts: { requestMs: 30_000, runMs: 900_000, pollMs: 5_000 },
    input: {
        schema: {
            body: zExaAgentRunBody.extend({
                effort: zExaAgentRunBody.shape.effort.unwrap().default("auto"),
            }),
        },
        toRequest: ({ data, utils }) => ({
            ...data.input,
            body: utils.json.pluck(data.input.body ?? {}, "$.stream").rest,
        }),
    },
    lifecycle: {
        start: async ({ data, utils, logger }) => {
            logger.info("submitting exa agent run", { url: data.request.url });
            const res = await utils.request();
            if (res.status < 200 || res.status >= 300) {
                return {
                    kind: "COMPLETED",
                    httpStatus: res.status,
                    output: res.body,
                };
            }
            const status = utils.json.optionalStr(res.body, "$.status");
            if (status === "completed") {
                return {
                    kind: "COMPLETED",
                    httpStatus: res.status,
                    output: res.body,
                };
            }
            const runId = utils.json.optionalStr(res.body, "$.id");
            if (runId === undefined) {
                throw new Error("Exa did not return an agent run id");
            }
            return { kind: "RUNNING", state: { externalRunId: runId } };
        },
        poll: async ({ data, utils, logger }) => {
            const runId = data.lifecycle.state.externalRunId;
            if (runId === undefined) {
                throw Object.assign(
                    new Error("exa agent poll without externalRunId in state"),
                    { retriable: false },
                );
            }
            const statusUrl = data.request.url + "/" +
                encodeURIComponent(runId);
            const res = await utils.http({ method: "GET", url: statusUrl });
            if (
                res.status === 408 || res.status === 429 ||
                res.status === 500 || res.status === 502 ||
                res.status === 503 || res.status === 504
            ) {
                logger.warn("exa agent status lookup transient", {
                    runId,
                    status: res.status,
                });
                return { kind: "RUNNING", pollAfterMs: 15_000 };
            }
            if (res.status < 200 || res.status >= 300) {
                return {
                    kind: "COMPLETED",
                    httpStatus: res.status,
                    output: res.body,
                };
            }
            const status = utils.json.optionalStr(res.body, "$.status");
            if (
                status === undefined || status === "queued" ||
                status === "running" || status === "pending" ||
                status === "in_progress"
            ) {
                return { kind: "RUNNING" };
            }
            if (status !== "completed") {
                const errMsg = utils.json.optionalStr(
                    res.body,
                    "$.error.message",
                ) ?? utils.json.optionalStr(res.body, "$.error");
                logger.warn("exa agent run did not complete", {
                    runId,
                    status,
                });
                return {
                    kind: "COMPLETED",
                    httpStatus: 500,
                    providerHttpStatus: 200,
                    output: {
                        id: runId,
                        status,
                        error: errMsg ?? "Exa agent run " + status,
                    },
                };
            }
            return {
                kind: "COMPLETED",
                httpStatus: 200,
                output: res.body,
            };
        },
        stop: async ({ data, utils, logger }) => {
            const runId = data.lifecycle.state.externalRunId;
            if (runId === undefined) {
                throw Object.assign(
                    new Error("exa agent stop without externalRunId in state"),
                    { retriable: false },
                );
            }
            const runUrl = data.request.url + "/" + encodeURIComponent(runId);
            const cancelRes = await utils.http({
                method: "POST",
                url: runUrl + "/cancel",
            });
            if (cancelRes.status < 200 || cancelRes.status >= 300) {
                logger.warn("exa agent cancel failed (ignored)", {
                    runId,
                    status: cancelRes.status,
                });
            }
            let reason = "";
            for (let attempt = 0; attempt < 3; attempt++) {
                if (attempt > 0) await utils.sleep(2_000);
                let read;
                try {
                    read = await utils.http({ method: "GET", url: runUrl });
                } catch (error) {
                    reason = "agent run status read failed: " + String(error);
                    break;
                }
                if (read.status < 200 || read.status >= 300) {
                    reason = "agent run status read answered HTTP " +
                        read.status;
                    break;
                }
                const status = utils.json.optionalStr(read.body, "$.status");
                if (
                    status === "completed" || status === "cancelled" ||
                    status === "failed"
                ) {
                    return {
                        kind: "COMPLETED",
                        httpStatus: 200,
                        output: read.body,
                    };
                }
                reason = "agent run still " + String(status) + " after cancel";
            }
            logger.warn("exa agent stop could not read final meter", {
                runId,
                reason,
            });
            return { kind: "UNRESOLVED", reason };
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "millidollars ($0.001)",
            description:
                "agent research spend in $0.001 units, settled from costDollars.total",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: ({ data }) => {
            const effort = data.input.body.effort;
            const maxCost = data.input.body.budget?.maxCostDollars;
            if (effort === "auto") {
                return { counts: { CREDIT: Math.ceil((maxCost ?? 5) * 1000) } };
            }
            if (effort === "ultra") {
                return {
                    counts: { CREDIT: Math.ceil((maxCost ?? 20) * 1000) },
                };
            }
            const fixed = effort === "minimal"
                ? 12
                : effort === "low"
                ? 25
                : effort === "medium"
                ? 100
                : effort === "high"
                ? 500
                : 1000;
            const ceiling = maxCost !== undefined
                ? Math.max(fixed, Math.ceil(maxCost * 1000))
                : fixed;
            return { counts: { CREDIT: ceiling } };
        },
        evidence: ({ data, utils }) => {
            const total = utils.json.optionalNum(
                data.output,
                "$.costDollars.total",
            ) ?? 0;
            return { counts: { CREDIT: Math.round(total * 1000) } };
        },
    },
});
