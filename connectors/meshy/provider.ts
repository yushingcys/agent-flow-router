import { defineProvider, presets } from "@shared/core";

/**
 * Meshy (docs.meshy.ai) - AI 3D generation, texturing, rigging, animation
 * and print preparation.
 *
 * Built on API v2: every v1 route with a v2 twin stops working on
 * 2027-03-15. Creative Lab has no v2 twin, so those endpoints stay on
 * `/creative-lab/<product>/v1`. Every endpoint except the animation library
 * is an asynchronous task, so the lifecycle lives ONCE here:
 *   - start: POST the create request. v2 answers 202 with the task object
 *     (`id`), Creative Lab with `{result: "<id>"}`.
 *   - poll: v2 tasks of every type are read on `/v2/tasks/{id}` (there are no
 *     per-endpoint read routes); a Creative Lab task only exists under its
 *     own create URL. A failed GET throws (retriable), because the task is
 *     still running, and charged, upstream. The exception is 403: Meshy
 *     withholds a result it flagged for third-party IP, and no retry helps.
 *   - no stop: DELETE refuses a running task (409) and a finished one is
 *     already paid for. We do not advertise what we cannot honor.
 *
 * Meshy documents no idempotency key: a host-side retry of the start tick
 * creates (and charges) a second task. Known gap, shared with kling.
 *
 * Account-wide routes (list tasks, delete, balance, usage records) are left
 * out on purpose: one Meshy key serves many callers, and those routes would
 * show one caller another's work.
 *
 * BILLING: credits. The finished task reports `consumed_credits` net of
 * refunds, and that claim settles the run; each endpoint's rate card
 * (docs.meshy.ai/api/pricing, 2026-12-25) prices the hold.
 */
export default defineProvider({
    name: "meshy",
    meta: {
        displayName: "Meshy",
        summary:
            "AI 3D generation: textured models from text or images, retexturing, remeshing, rigging, animation, and 3D-print preparation.",
        description: "Meshy turns text, one photo, or several views into 3D " +
            "models, then prepares them for use: texturing, remeshing, UV " +
            "unwrapping, shape edits, format conversion, real-world " +
            "sizing, auto-rigging, library and generated animation, and " +
            "printability checks, repair, splitting and multi-color files. " +
            "The Creative Lab endpoints turn a photo into printable " +
            "merchandise such as keychains, magnets, figures, lamps and " +
            "keycaps. Tasks chain by id: the `id` of one finished task is " +
            "the `input_task_id` of the next.",
        homepageUrl: "https://www.meshy.ai",
        docsUrl: "https://docs.meshy.ai",
        categories: ["3d-generation"],
        notes: [
            "Every task is asynchronous: most finish in 5 seconds to 3 " +
            "minutes, longer when Meshy's queue is busy.",
            "Download links in the result stop working at `expires_at`, 3 " +
            "days after the task finishes. Meshy deletes the files then, " +
            "so chain follow-up tasks before that too.",
            "Source images, models and videos must be public https:// " +
            "URLs; inline base64 is not accepted.",
            "Failed tasks are refunded and cost nothing.",
        ],
    },
    auth: { inject: presets.auth.bearer() },
    request: { baseUrl: "https://api.meshy.ai/openapi" },
    // Meshy's own samples wait up to 60 minutes before giving up
    timeouts: { requestMs: 60_000, runMs: 3_600_000, pollMs: 5_000 },
    lifecycle: {
        start: async ({ utils, logger }) => {
            const res = await utils.request();
            if (res.status < 200 || res.status >= 300) {
                // refused before a task existed (bad input, 402 out of
                // credits, 429): DATA, zero-billed
                return {
                    kind: "COMPLETED",
                    httpStatus: res.status,
                    output: res.body,
                };
            }
            const taskId = utils.json.optionalStr(res.body, "$.id") ??
                utils.json.optionalStr(res.body, "$.result");
            if (taskId === undefined || taskId === "") {
                throw Object.assign(
                    new Error("Meshy create returned no task id"),
                    { retriable: false },
                );
            }
            logger.debug("meshy task created", { taskId });
            const wait = Number(res.headers["retry-after"]);
            return {
                kind: "RUNNING",
                state: { externalRunId: taskId },
                ...(wait > 0 ? { pollAfterMs: Math.ceil(wait * 1000) } : {}),
            };
        },
        poll: async ({ data, utils, logger }) => {
            const taskId = data.lifecycle.state.externalRunId;
            if (taskId === undefined) {
                throw Object.assign(
                    new Error("meshy poll without externalRunId in state"),
                    { retriable: false },
                );
            }
            const res = await utils.http(
                data.request.url.includes("/creative-lab/")
                    ? { method: "GET", url: data.request.url + "/" + taskId }
                    : { method: "GET", path: "/openapi/v2/tasks/" + taskId },
            );
            if (res.status === 403) {
                logger.warn("meshy withheld the task result", { taskId });
                return {
                    kind: "COMPLETED",
                    httpStatus: 403,
                    output: res.body,
                };
            }
            if (res.status < 200 || res.status >= 300) {
                throw new Error("Meshy task read returned " + res.status);
            }
            const status = utils.json.optionalStr(res.body, "$.status");
            if (status === "SUCCEEDED") {
                return {
                    kind: "COMPLETED",
                    httpStatus: 200,
                    providerHttpStatus: res.status,
                    output: res.body,
                };
            }
            if (status === "FAILED" || status === "CANCELED") {
                logger.warn("meshy task did not succeed", { taskId, status });
                return {
                    kind: "COMPLETED",
                    httpStatus: status === "CANCELED" ? 409 : 500,
                    providerHttpStatus: res.status,
                    output: res.body,
                };
            }
            // PENDING | IN_PROGRESS, or a status we do not know: in flight
            const wait = Number(res.headers["retry-after"]);
            return {
                kind: "RUNNING",
                state: {
                    externalRunId: taskId,
                    ...(status !== undefined ? { stage: status } : {}),
                },
                ...(wait > 0 ? { pollAfterMs: Math.ceil(wait * 1000) } : {}),
            };
        },
    },
    usage: {
        credits: {
            default: {
                label: "Meshy credits",
                description: "Meshy API credits, drawn from the plan's " +
                    "monthly allowance and credit packs.",
            },
        },
        /** The vendor's own meter: `consumed_credits` on the finished task,
         *  net of refunds. Null (Meshy could not read the charge) claims
         *  nothing, and the rate card settles. */
        consolidate: ({ data, utils }) => {
            const { value, rest } = utils.json.pluck(
                data.output,
                "$.consumed_credits",
            );
            const credits: Record<string, number> = typeof value === "number"
                ? { default: value }
                : {};
            return { credits, output: rest };
        },
    },
});
