import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zTavilyResearchBody } from "./schema/inputs.ts";

/**
 * POST /research + GET /research/{request_id} — multi-step web research
 * agent that synthesizes a cited report (prose or `output_schema` JSON).
 *
 * BILLING: Tavily documents 4-110 credits for `model: "mini"` and 15-250
 * credits for `model: "pro"` (with `"auto"` selecting up to `"pro"`).
 * Pre-run `estimate` reserves the tier ceiling (110 for `mini`, 250 for
 * `pro` / `auto`); polling requests `include_usage=true` on
 * `GET /research/{request_id}` so the terminal 200 carries exact
 * `usage.credits`, settled by `evidence` and `consolidate` (byte-identical
 * to `tavily#search`'s `consolidate`).
 */
export default defineEndpoint({
    meta: {
        displayName: "Tavily Research",
        summary: "Research a question across the web into a cited report.",
        description: "Run Tavily's asynchronous research agent across " +
            "multiple web searches and source reads to produce a cited " +
            "report (`content` + `sources`), either in Markdown with " +
            "configurable citation style (`numbered`, `mla`, `apa`, " +
            "`chicago`) or as validated JSON matching `output_schema`. " +
            "Optionally ground the report in up to 5 caller-supplied text, " +
            "Markdown, or JSON `files` alongside live web sources. Costs " +
            '4-110 credits with `model: "mini"` and 15-250 credits with ' +
            '`model: "pro"` (settled at actual `usage.credits` consumed).',
        docsUrl: "https://docs.tavily.com/documentation/api-reference/" +
            "endpoint/research",
        categories: ["agents", "web-search"],
        notes: [
            "Pre-run estimate holds the model tier's maximum ceiling (110 credits for 'mini', 250 credits for 'pro' or 'auto'); settlement charges the exact `usage.credits` reported on completion.",
            'Pass `model: "mini"` for narrow questions to cap pre-run holds at 110 credits instead of 250.',
        ],
    },
    request: { method: "POST", path: "/research" },
    timeouts: { requestMs: 30_000, runMs: 900_000, pollMs: 5_000 },
    input: {
        schema: {
            body: zTavilyResearchBody.extend({
                model: zTavilyResearchBody.shape.model.unwrap().default("auto"),
                citation_format: zTavilyResearchBody.shape.citation_format
                    .unwrap().default("numbered"),
                output_length: zTavilyResearchBody.shape.output_length.unwrap()
                    .default("standard"),
            }),
        },
        toRequest: ({ data, utils }) => ({
            ...data.input,
            body: utils.json.pluck(data.input.body ?? {}, "$.stream").rest,
        }),
    },
    lifecycle: {
        start: async ({ data, utils, logger }) => {
            logger.info("submitting tavily research task", {
                url: data.request.url,
            });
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
            const requestId = utils.json.optionalStr(res.body, "$.request_id");
            if (requestId === undefined) {
                throw new Error("Tavily did not return a request_id");
            }
            return { kind: "RUNNING", state: { externalRunId: requestId } };
        },
        poll: async ({ data, utils, logger }) => {
            const requestId = data.lifecycle.state.externalRunId;
            if (requestId === undefined) {
                throw Object.assign(
                    new Error(
                        "tavily research poll without externalRunId in state",
                    ),
                    { retriable: false },
                );
            }
            const statusUrl = data.request.url + "/" +
                encodeURIComponent(requestId);
            const res = await utils.http({
                method: "GET",
                url: statusUrl,
                queryParams: { include_usage: "true" },
            });
            if (
                res.status === 408 || res.status === 429 ||
                res.status === 500 || res.status === 502 ||
                res.status === 503 || res.status === 504
            ) {
                logger.warn("tavily research status lookup transient", {
                    requestId,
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
                res.status === 202 || status === undefined ||
                status === "pending" || status === "in_progress"
            ) {
                return { kind: "RUNNING" };
            }
            if (status !== "completed") {
                const errMsg = utils.json.optionalStr(
                    res.body,
                    "$.detail.error",
                ) ?? utils.json.optionalStr(res.body, "$.error");
                logger.warn("tavily research task did not complete", {
                    requestId,
                    status,
                });
                return {
                    kind: "COMPLETED",
                    httpStatus: 500,
                    providerHttpStatus: res.status,
                    output: {
                        request_id: requestId,
                        status,
                        detail: {
                            error: errMsg ?? "Tavily research task " + status,
                        },
                    },
                };
            }
            return {
                kind: "COMPLETED",
                httpStatus: 200,
                output: res.body,
            };
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "research credits",
            description:
                "4-110 credits for mini, 15-250 credits for pro or auto",
            consumes: { credit: "default", amount: 1 },
        },
        estimate: ({ data }) => ({
            counts: {
                CREDIT: data.input.body.model === "mini" ? 110 : 250,
            },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                CREDIT:
                    utils.json.optionalNum(data.output, "$.usage.credits") ?? 0,
            },
        }),
        consolidate: ({ data, utils }) => {
            const { value, rest } = utils.json.pluck(data.output, "$.usage");
            const credits = value === undefined
                ? undefined
                : utils.json.optionalNum(value, "$.credits");
            return {
                credits: {
                    ...(credits !== undefined ? { default: credits } : {}),
                },
                output: rest,
            };
        },
    },
});
