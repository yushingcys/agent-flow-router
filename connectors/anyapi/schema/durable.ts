import type {
    HookLogger,
    LifecycleOutcome,
    LifecycleStartData,
    LifecycleTickData,
    LifecycleUtils,
} from "@shared/core";

/**
 * The shared lifecycle of AnyAPI's durable SKUs, the ones its catalog marks
 * `execution.mode: "durable"` (getanyapi.com/docs/durable-requests, read
 * 2026-12-25). Their POST waits up to 60 seconds: a result ready by then is
 * the ordinary 200 envelope, anything slower is a 202 Request snapshot to
 * poll.
 */

/**
 * START: the compiled request plus a run-stable Idempotency-Key, which the
 * vendor asks for on every durable call, so a retried activity rejoins the
 * same paid Request.
 */
export const durableStart = async (
    { data, utils }: { data: LifecycleStartData; utils: LifecycleUtils },
): Promise<LifecycleOutcome> => {
    const res = await utils.request({
        headers: {
            ...data.request.headers,
            "Idempotency-Key": data.run.runId,
        },
    });
    if (res.status !== 202) {
        return { kind: "COMPLETED", httpStatus: res.status, output: res.body };
    }
    const requestId = utils.json.optionalStr(res.body, "$.requestId");
    if (requestId === undefined || requestId === "") {
        throw Object.assign(
            new Error("AnyAPI accepted a durable request without a requestId"),
            { retriable: false },
        );
    }
    const wait = utils.json.optionalNum(res.body, "$.retryAfterSeconds") ?? 5;
    return {
        kind: "RUNNING",
        state: { externalRunId: requestId },
        pollAfterMs: Math.max(wait, 1) * 1000,
    };
};

/**
 * POLL: `GET /v1/requests/{id}`, free, no faster than `retryAfterSeconds`.
 *
 *   - `succeeded` settles on `result`, the same envelope a 200 carries.
 *   - `failed` / `expired` settle as a synthesized 500 (zero-billed).
 *   - A snapshot with a `collectUrl` was charged when it started and can
 *     run for 48 hours. After 120 reads (about ten minutes) it settles at
 *     that charge and hands the caller the link, which needs no API key;
 *     timing out instead would lose both the money and the answer. Its
 *     `note` is dropped: the refund it promises goes to our account.
 */
export const durablePoll = async (
    { data, utils, logger }: {
        data: LifecycleTickData;
        utils: LifecycleUtils;
        logger: HookLogger;
    },
): Promise<LifecycleOutcome> => {
    const requestId = data.lifecycle.state.externalRunId;
    if (requestId === undefined) {
        throw Object.assign(
            new Error("AnyAPI durable poll without externalRunId in state"),
            { retriable: false },
        );
    }
    const res = await utils.http({
        method: "GET",
        path: "/v1/requests/" + encodeURIComponent(requestId),
    });
    if (res.status === 429 || res.status >= 500) {
        // Our READ failed; the paid Request runs on regardless.
        const after = Number(res.headers["retry-after"]);
        return {
            kind: "RUNNING",
            pollAfterMs: after > 0 ? Math.min(after, 60) * 1000 : 10_000,
        };
    }
    if (res.status < 200 || res.status >= 300) {
        return { kind: "COMPLETED", httpStatus: res.status, output: res.body };
    }
    const status = utils.json.optionalStr(res.body, "$.status");
    const result = utils.json.optionalGet(res.body, "$.result");
    if (status === "succeeded" && result !== undefined) {
        return { kind: "COMPLETED", httpStatus: 200, output: result };
    }
    if (status !== "queued" && status !== "running") {
        const code = utils.json.optionalStr(res.body, "$.error.code") ??
            "request_" + String(status);
        logger.warn("anyapi durable request ended without a result", {
            requestId,
            code,
        });
        return {
            kind: "COMPLETED",
            httpStatus: 500,
            providerHttpStatus: res.status,
            output: {
                error: "AnyAPI ended the request without a result: " + code,
                code,
                requestId,
            },
        };
    }
    const collectUrl = utils.json.optionalStr(res.body, "$.collectUrl");
    if (collectUrl && data.lifecycle.state.timing.attempts >= 120) {
        logger.info("anyapi durable request handed over to its collectUrl", {
            requestId,
        });
        return {
            kind: "COMPLETED",
            httpStatus: 200,
            output: utils.json.pluck(res.body, "$.note").rest,
        };
    }
    const wait = utils.json.optionalNum(res.body, "$.retryAfterSeconds") ?? 5;
    return { kind: "RUNNING", pollAfterMs: Math.max(wait, 1) * 1000 };
};
