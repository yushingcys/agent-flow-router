import type { LifecyclePollFn, LifecycleStartFn } from "@shared/core";

/**
 * The async task protocol shared by the live reads and the contact finders
 * (docs.reversecontact.com/guides/polling): submit, then long-poll
 * `GET /v2/webhooks/{webhookId}?wait=20` until `succeeded` or `errored`.
 * Polls are free. The vendor documents no cancel for a single task and takes
 * the credits when it is created, so there is no `stop`.
 */
const start: LifecycleStartFn = async ({ data, utils }) => {
    // The contact finders document an Idempotency-Key (24h): a retried
    // submit then returns the first task instead of buying a second lookup.
    const res = await utils.request(
        data.request.url.includes("/v2/contact/")
            ? {
                headers: {
                    ...data.request.headers,
                    "Idempotency-Key": data.run.runId,
                },
            }
            : {},
    );
    if (res.status < 200 || res.status >= 300) {
        return { kind: "COMPLETED", httpStatus: res.status, output: res.body };
    }
    const id = utils.json.optionalGet(res.body, "$.data.webhookId");
    if (typeof id !== "string" || id === "") {
        throw Object.assign(
            new Error("Reverse Contact task without a webhookId"),
            { retriable: false },
        );
    }
    return { kind: "RUNNING", state: { externalRunId: id } };
};

const poll: LifecyclePollFn = async ({ data, utils }) => {
    const id = data.lifecycle.state.externalRunId;
    if (id === undefined) {
        throw Object.assign(
            new Error("reversecontact poll without externalRunId in state"),
            { retriable: false },
        );
    }
    const res = await utils.http({
        method: "GET",
        path: "/v2/webhooks/" + encodeURIComponent(id),
        queryParams: { wait: "20" },
    });
    // the task is paid for and running: a blip on the read is not its answer
    if (res.status === 429 || res.status >= 500) return { kind: "RUNNING" };
    if (res.status < 200 || res.status >= 300) {
        return { kind: "COMPLETED", httpStatus: res.status, output: res.body };
    }
    const status = utils.json.optionalGet(res.body, "$.data.status");
    if (status === "succeeded") {
        return { kind: "COMPLETED", httpStatus: 200, output: res.body };
    }
    if (status !== "errored") return { kind: "RUNNING" };

    const code = utils.json.optionalGet(res.body, "$.data.errorCode");
    const missed = typeof code === "string" && code.endsWith("-not-found");
    const spent = utils.json.optionalNum(res.body, "$.data.creditsConsumed");
    if (missed && spent !== undefined && spent > 0) {
        // a live read that found no profile keeps its credits: the vendor
        // billed an answer, so it settles as one, `errorCode` included
        return { kind: "COMPLETED", httpStatus: 200, output: res.body };
    }
    return {
        kind: "COMPLETED",
        httpStatus: missed
            ? 404
            : code === "invalid-request"
            ? 422
            : code === "data-subject-blocked"
            ? 451
            : 502,
        providerHttpStatus: res.status,
        output: res.body,
    };
};

export const taskLifecycle = { start, poll };
