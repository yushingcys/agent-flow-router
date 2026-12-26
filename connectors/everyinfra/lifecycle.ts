import type {
    TypedLifecycleOutcome,
    TypedLifecycleStartCtx,
    TypedLifecycleTickCtx,
} from "@shared/core";

/**
 * The run protocol of the capabilities EveryInfra only serves as jobs: the
 * POST answers 202 with a `job_id`, and `GET /api/v1/jobs/{job_id}` (free) is
 * polled until the job is `succeeded` or `failed`. The finished job carries
 * the same `results` and `billing` as a synchronous response, so the
 * provider's settle hooks read both.
 */
export const jobLifecycle = {
    start: async (
        { data, utils }: TypedLifecycleStartCtx<unknown>,
    ): Promise<TypedLifecycleOutcome<undefined>> => {
        // Without a key, a resubmit past the vendor's five-minute window
        // starts and charges a second job.
        const response = await utils.request({
            headers: {
                ...data.request.headers,
                "Idempotency-Key": data.run.runId,
            },
        });
        if (response.status < 200 || response.status >= 300) {
            return {
                kind: "COMPLETED",
                httpStatus: response.status,
                output: response.body,
            };
        }
        const jobId = utils.json.optionalGet(response.body, "$.job_id");
        if (typeof jobId !== "string" || jobId === "") {
            throw new Error("EveryInfra did not return a job_id");
        }
        return { kind: "RUNNING", state: { externalRunId: jobId } };
    },
    poll: async (
        { data, utils }: TypedLifecycleTickCtx<unknown, unknown>,
    ): Promise<TypedLifecycleOutcome<undefined>> => {
        const jobId = data.lifecycle.state.externalRunId;
        if (jobId === undefined) {
            throw Object.assign(
                new Error("everyinfra poll without externalRunId"),
                { retriable: false },
            );
        }
        const response = await utils.http({
            method: "GET",
            path: "/api/v1/jobs/" + encodeURIComponent(jobId),
        });
        if (response.status === 429 || response.status >= 500) {
            // The lookup failed, not the job, which keeps running.
            return { kind: "RUNNING", pollAfterMs: 15_000 };
        }
        if (response.status < 200 || response.status >= 300) {
            return {
                kind: "COMPLETED",
                httpStatus: response.status,
                output: response.body,
            };
        }
        const status = utils.json.optionalGet(response.body, "$.status");
        if (status === "succeeded") {
            return {
                kind: "COMPLETED",
                httpStatus: 200,
                output: response.body,
            };
        }
        if (status === "failed") {
            return {
                kind: "COMPLETED",
                httpStatus: 502,
                providerHttpStatus: response.status,
                output: response.body,
            };
        }
        // submitting, running, finalizing, or submit_unknown, which the
        // vendor asks callers to keep polling and never to resubmit
        return { kind: "RUNNING" };
    },
};
