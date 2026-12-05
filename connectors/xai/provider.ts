import { defineProvider, presets } from "@shared/core";

/**
 * xAI (api.x.ai) — Grok Imagine Video generation, editing, and extension.
 *
 * All video operations share one bearer credential (`XAI_API_KEY` /
 * `XAI_CREDENTIALS_API_KEY`), one base URL (`https://api.x.ai`), and one
 * asynchronous task lifecycle:
 *   - start: POST `/v1/videos/generations`, `/v1/videos/edits`, or
 *     `/v1/videos/extensions`. A non-2xx is DATA (COMPLETED, zero-billed by
 *     the engine); a 2xx without `request_id` is a contract violation
 *     (deterministic non-retriable throw); else park RUNNING with
 *     `externalRunId: request_id`.
 *   - poll: GET `/v1/videos/{request_id}`. A non-2xx on OUR poll GET THROWS
 *     (retriable) rather than abandoning a running paid job (design D7).
 *     Terminal states:
 *       - `failed` or `expired`: synthesize 500, zero-billed.
 *       - `done` with `video.respect_moderation === false` and no `video.url`:
 *         synthesize 422, zero-billed.
 *       - `done` without a usable `video.url`: synthesize 502, zero-billed.
 *       - `done` with `video.url`: settle 200.
 *     Any other status (`pending`, `in_progress`, etc.) remains RUNNING
 *     (bounded by `timeouts.runMs`).
 *   - no stop: xAI exposes no video cancel endpoint.
 *
 * BILLING: xAI prices video directly in US dollars per output second (by
 * resolution) plus media input charges, and returns the authoritative charge
 * on the completed task as `usage.cost_in_usd_ticks` (1 USD = 1e10 ticks).
 * `usage.consolidate` strips `$.usage` from the payload (D27) and claims
 * `cost_in_usd_ticks / 1e10` when present; if absent, the engine's derived
 * fold from each endpoint's `evidence` settles instead.
 */
export default defineProvider({
    name: "xai",
    meta: {
        displayName: "xAI",
        summary:
            "AI video generation, editing, and extension with xAI's Grok Imagine Video models.",
        description:
            "AI video generation, editing, and extension on the xAI API " +
            "with the Grok Imagine Video family (Grok Imagine Video 1.5, " +
            "1.5 Lite, and Grok Imagine Video) — create 1-15s videos up to " +
            "1080p from text prompts, starting/ending frames, keyframes, " +
            "reference images, and voice references with native lip-synced " +
            "speech and audio, or edit and extend existing MP4 clips.",
        homepageUrl: "https://x.ai",
        docsUrl: "https://docs.x.ai/docs/guides/video-generations",
        categories: ["video-generation"],
        notes: [
            "Generation is asynchronous (typically 15 seconds to a few " +
            "minutes) — poll the run rather than blocking on it.",
            "The completed run returns video.url (MP4) — the temporary link " +
            "expires, so download promptly.",
            "Media inputs accept public https:// URLs or base64 data: URIs.",
            "Native synchronized audio (dialogue, sound effects, music) is " +
            "generated automatically with the video.",
            "There is no cancel endpoint: a submitted task runs to " +
            "completion. Rejected requests, failed/expired tasks, and " +
            "moderation blocks cost nothing.",
        ],
    },
    auth: { inject: presets.auth.bearer() },
    request: {
        baseUrl: "https://api.x.ai",
        headers: { Accept: "application/json" },
    },
    timeouts: { requestMs: 60_000, runMs: 1_800_000, pollMs: 5_000 },
    lifecycle: {
        start: async ({ utils, logger }) => {
            const res = await utils.request();
            if (res.status < 200 || res.status >= 300) {
                return {
                    kind: "COMPLETED",
                    httpStatus: res.status,
                    output: res.body,
                };
            }
            const requestId = utils.json.optionalGet(res.body, "$.request_id");
            if (typeof requestId !== "string" || requestId === "") {
                throw Object.assign(
                    new Error("xAI video submit returned no request_id"),
                    { retriable: false },
                );
            }
            logger.debug("xai video task submitted", { requestId });
            return { kind: "RUNNING", state: { externalRunId: requestId } };
        },
        poll: async ({ data, utils, logger }) => {
            const runId = data.lifecycle.state.externalRunId;
            if (runId === undefined) {
                throw Object.assign(
                    new Error("xai poll without externalRunId in state"),
                    { retriable: false },
                );
            }
            const res = await utils.http({
                method: "GET",
                path: "/v1/videos/" + encodeURIComponent(runId),
            });
            if (res.status < 200 || res.status >= 300) {
                throw new Error(
                    "xAI video status query returned " + String(res.status),
                );
            }
            const task = res.body;
            const status = utils.json.optionalGet(task, "$.status");
            if (status === "failed" || status === "expired") {
                logger.warn("xai video task reached a terminal failure", {
                    runId,
                    status,
                });
                return {
                    kind: "COMPLETED",
                    httpStatus: 500,
                    providerHttpStatus: res.status,
                    output: task,
                };
            }
            if (status !== "done") {
                return {
                    kind: "RUNNING",
                    state: {
                        externalRunId: runId,
                        ...(typeof status === "string"
                            ? { stage: status }
                            : {}),
                    },
                };
            }
            const videoUrl = utils.json.optionalGet(task, "$.video.url");
            if (typeof videoUrl !== "string" || videoUrl === "") {
                const moderated = utils.json.optionalGet(
                    task,
                    "$.video.respect_moderation",
                ) === false;
                logger.warn(
                    moderated
                        ? "xai video task blocked by moderation"
                        : "xai video task completed without video.url",
                    { runId },
                );
                return {
                    kind: "COMPLETED",
                    httpStatus: moderated ? 422 : 502,
                    providerHttpStatus: res.status,
                    output: task,
                };
            }
            return {
                kind: "COMPLETED",
                httpStatus: 200,
                providerHttpStatus: res.status,
                output: task,
            };
        },
    },
    output: {
        fromError: ({ data, utils }) => {
            const nestedMsg = utils.json.optionalGet(
                data.output,
                "$.error.message",
            );
            const flatErr = utils.json.optionalGet(data.output, "$.error");
            const flatMsg = utils.json.optionalGet(data.output, "$.message");
            const nestedCode = utils.json.optionalGet(
                data.output,
                "$.error.code",
            );
            const flatCode = utils.json.optionalGet(data.output, "$.code");
            const status = utils.json.optionalGet(data.output, "$.status");
            const moderated = utils.json.optionalGet(
                data.output,
                "$.video.respect_moderation",
            ) === false;
            const message = typeof nestedMsg === "string" && nestedMsg !== ""
                ? nestedMsg
                : typeof flatErr === "string" && flatErr !== ""
                ? flatErr
                : typeof flatMsg === "string" && flatMsg !== ""
                ? flatMsg
                : moderated
                ? "Video generation was blocked by xAI content moderation"
                : status === "expired"
                ? "xAI video generation task expired before retrieval"
                : status === "failed"
                ? "xAI video generation task failed"
                : "xAI API error";
            const code = typeof nestedCode === "string" && nestedCode !== ""
                ? nestedCode
                : typeof flatCode === "string" && flatCode !== ""
                ? flatCode
                : undefined;
            return {
                message,
                ...(code !== undefined ? { code } : {}),
                raw: data.output,
            };
        },
    },
    usage: {
        credits: { default: { label: "US dollars" } },
        consolidate: ({ data, utils }) => {
            const { value, rest } = utils.json.pluck(data.output, "$.usage");
            const ticks = value !== undefined
                ? utils.json.optionalNum(value, "$.cost_in_usd_ticks")
                : undefined;
            const credits: Record<string, number> =
                ticks !== undefined && Number.isFinite(ticks) && ticks > 0
                    ? { default: Number((ticks / 1e10).toPrecision(12)) }
                    : {};
            return { credits, output: rest };
        },
    },
});
