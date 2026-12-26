import { defineProvider, presets } from "@shared/core";

/**
 * Gamma (developers.gamma.app) - presentations, documents, social posts and
 * web pages from a prompt or from finished text.
 *
 * Three asynchronous generators share the lifecycle here:
 *   - start: POST answers a `generationId`.
 *   - poll: `GET <create route>/{id}` until completed or failed. The
 *     multi-page route has no reader of its own; its jobs are read under
 *     `/agent/generations`. A failed GET throws (retriable): the job still
 *     runs, and spends credits, upstream.
 *   - no stop: Gamma documents no cancel.
 *
 * ONE GAMMA WORKSPACE SERVES MANY CALLERS, which shapes this connector:
 *   - `credits.remaining` is our own balance, so poll drops it before
 *     anything else sees it, on failures too.
 *   - the agent endpoints pin `disableConnectors`, so a caller's prompt can
 *     not reach the workspace's connected Notion, Slack and the like.
 *   - left out: listing, search, edit, duplicate, export, sharing, archive,
 *     delete, folders and analytics (they act on any gamma in the workspace),
 *     and `templateId`, `folderId` and `emailOptions` (they name another
 *     gamma, a folder, or send mail).
 *
 * BILLING: credits. The finished job reports `credits.deducted`, and that
 * settles the run. Gamma documents no idempotency key: a host-side retry of
 * the start tick starts (and bills) a second job.
 */
export default defineProvider({
    name: "gamma",
    meta: {
        displayName: "Gamma",
        summary:
            "Generate presentations, documents, social posts and web pages from a prompt or markdown, with PPTX and PDF export.",
        description: "Gamma turns a prompt, notes or finished markdown into " +
            "a designed presentation, document, social post or web page, and " +
            "returns its link plus a PPTX, PDF or PNG file on request. The " +
            "Gamma 5 agent plans, writes, researches and designs from a " +
            "brief; the Classic generator keeps your own text and gives " +
            "direct control over cards, language and images.",
        homepageUrl: "https://gamma.app",
        docsUrl: "https://developers.gamma.app",
        categories: ["presentations"],
        notes: [
            "Generation is asynchronous: most finish in 1 to 3 minutes, " +
            "longer for big decks with AI images.",
            "Set exportAs to get a file. exportUrl works for anyone who has " +
            "it and expires after about a week, so download it.",
            "The gamma's link opens for anyone who has it unless you set " +
            "sharingOptions.externalAccess to noAccess.",
        ],
    },
    auth: { inject: presets.auth.header("X-API-KEY") },
    request: { baseUrl: "https://public-api.gamma.app" },
    // a relaxed agent job may work for 40 minutes; Gamma advises 45
    timeouts: { requestMs: 60_000, runMs: 2_700_000, pollMs: 5_000 },
    lifecycle: {
        start: async ({ utils, logger }) => {
            const res = await utils.request();
            if (res.status < 200 || res.status >= 300) {
                // refused before a job existed: DATA, zero-billed
                return {
                    kind: "COMPLETED",
                    httpStatus: res.status,
                    output: res.body,
                };
            }
            const id = utils.json.optionalStr(res.body, "$.generationId");
            if (id === undefined || id === "") {
                throw Object.assign(
                    new Error("Gamma create returned no generationId"),
                    { retriable: false },
                );
            }
            logger.debug("gamma generation started", { id });
            return { kind: "RUNNING", state: { externalRunId: id } };
        },
        poll: async ({ data, utils, logger }) => {
            const id = data.lifecycle.state.externalRunId;
            if (id === undefined) {
                throw Object.assign(
                    new Error("gamma poll without externalRunId in state"),
                    { retriable: false },
                );
            }
            const res = await utils.http({
                method: "GET",
                url: data.request.url.replace("/multi-page", "") + "/" +
                    encodeURIComponent(id),
            });
            if (res.status < 200 || res.status >= 300) {
                throw new Error("Gamma status returned " + String(res.status));
            }
            const status = utils.json.optionalStr(res.body, "$.status");
            if (status !== "completed" && status !== "failed") {
                return {
                    kind: "RUNNING",
                    state: {
                        externalRunId: id,
                        ...(status !== undefined ? { stage: status } : {}),
                    },
                };
            }
            const output =
                utils.json.pluck(res.body, "$.credits.remaining").rest;
            if (status === "failed") {
                const code = utils.json.optionalNum(
                    res.body,
                    "$.error.statusCode",
                );
                logger.warn("gamma generation failed", {
                    id,
                    code: code ?? null,
                });
                return {
                    kind: "COMPLETED",
                    httpStatus: code !== undefined && code >= 400 && code < 600
                        ? code
                        : 500,
                    providerHttpStatus: res.status,
                    output,
                };
            }
            return {
                kind: "COMPLETED",
                httpStatus: 200,
                providerHttpStatus: res.status,
                output,
            };
        },
    },
    usage: {
        credits: {
            default: {
                label: "Gamma credits",
                description: "Gamma AI credits from the workspace plan, " +
                    "top-ups and auto-recharge.",
            },
        },
        /** `credits.deducted`: what Gamma took for this job. Best-effort on
         *  their side and sometimes absent, which claims nothing. */
        consolidate: ({ data, utils }) => {
            const { value, rest } = utils.json.pluck(data.output, "$.credits");
            const deducted = value === undefined
                ? undefined
                : utils.json.optionalNum(value, "$.deducted");
            const credits: Record<string, number> = deducted === undefined
                ? {}
                : { default: deducted };
            return { credits, output: rest };
        },
        evidence: ({ data, utils, logger }) => {
            const deducted = utils.json.optionalNum(
                data.output,
                "$.credits.deducted",
            );
            const counts: Record<string, number> = {};
            if (deducted === undefined) {
                logger.warn(
                    "gamma generation finished without a credit figure - zero-billing",
                );
            } else counts.CREDIT = deducted;
            return { counts };
        },
    },
});
