import type { LifecyclePollFn, LifecycleStartFn } from "@shared/core";

/**
 * The Ark video task lifecycle (submit, then poll), shared by every Seedance
 * endpoint so each one reduces to data: meta + notes + the create-task
 * request + its input schema + its rate card.
 *   - start: POST the create-task request. An Ark API error (non-2xx) is DATA
 *     (COMPLETED, zero-billed by the engine); a 2xx without a task id is an Ark
 *     contract violation (deterministic throw); else park with the task id as
 *     `externalRunId`.
 *   - poll: GET the task. A non-2xx on OUR GET THROWS (design D7) - the task is
 *     very likely still running, and BytePlus bills for the generation whether
 *     or not we keep asking, so abandoning it as a provider error would hand
 *     the caller an error for a video we paid for. Terminal task failures DO
 *     settle: failed/cancelled/expired synthesize 500, succeeded-without-a-url
 *     synthesizes 502, both zero-billed.
 *   - no stop: Ark's cancel applies only to `queued` tasks, so v1 declares
 *     `stoppable: false`. We do not advertise what we cannot honor.
 *
 * NO `lifecycle.state` schema: nothing needs the fn-owned `data` bag. The task
 * id rides the first-class `externalRunId` and the task status rides `stage`.
 * v1 had to stash the billing tier there; v2's evidence fn reads the REQUEST
 * instead (design D4), which is both authoritative and immune to the poll-echo
 * drift that silently zeroed v1's cost accounting for weeks.
 *
 * NOTE (idempotency): Ark documents no Idempotency-Key, so the submit is not
 * deduplicated - a host-side retry of the start tick could double-submit.
 * Carried over from v1 as a known gap.
 */
export const taskStart: LifecycleStartFn = async ({ utils, logger }) => {
    // the DEFAULT RELAY: method/url/headers from the compiled request,
    // body from the caller input AFTER input.toRequest - so the pinned
    // model id and the duration sentinel are already in place (D8)
    const res = await utils.request();
    if (res.status < 200 || res.status >= 300) {
        // Ark API error (bad reference URL, model not open, quota) -
        // no task was created, so nothing will be billed: DATA.
        return {
            kind: "COMPLETED",
            httpStatus: res.status,
            output: res.body,
        };
    }
    const taskId = utils.json.optionalGet(res.body, "$.id");
    if (typeof taskId !== "string" || taskId === "") {
        // 2xx with no id: Ark violated its own contract. Deterministic
        // - retrying cannot fix it.
        throw Object.assign(
            new Error("ByteDance submit returned no task id"),
            { retriable: false },
        );
    }
    logger.debug("ark generation task submitted", { taskId });
    return { kind: "RUNNING", state: { externalRunId: taskId } };
};

export const taskPoll: LifecyclePollFn = async ({ data, utils, logger }) => {
    const runId = data.lifecycle.state.externalRunId;
    if (runId === undefined) {
        // corrupted thread state - deterministic, never retriable
        throw Object.assign(
            new Error("bytedance poll without externalRunId in state"),
            { retriable: false },
        );
    }
    const res = await utils.http({
        method: "GET",
        path: "/api/v3/contents/generations/tasks/" +
            encodeURIComponent(runId),
    });
    if (res.status < 200 || res.status >= 300) {
        // design D7: OUR poll GET failed while the task is very likely
        // still generating - and billing. Throw (retriable) rather
        // than settle, so a transient Ark blip does not abandon a
        // video we are paying for.
        throw new Error(
            "ByteDance task query returned " + String(res.status),
        );
    }
    const task = res.body;
    const status = utils.json.optionalGet(task, "$.status");
    if (status === "queued" || status === "running") {
        return {
            kind: "RUNNING",
            state: { externalRunId: runId, stage: status },
        };
    }
    if (
        status === "failed" || status === "cancelled" ||
        status === "expired"
    ) {
        logger.warn("ark task reached a terminal failure", {
            runId,
            status,
        });
        return {
            kind: "COMPLETED",
            // OURS synthesized (the TASK failed) / THEIRS was a 200
            // (the poll exchange itself succeeded) - design D12
            httpStatus: 500,
            providerHttpStatus: res.status,
            output: task,
        };
    }
    // succeeded → the result rides on content.video_url
    const videoUrl = utils.json.optionalGet(
        task,
        "$.content.video_url",
    );
    if (typeof videoUrl !== "string" || videoUrl === "") {
        logger.warn("ark task succeeded without content.video_url", {
            runId,
        });
        return {
            kind: "COMPLETED",
            httpStatus: 502,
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
};

/** Caveats true of EVERY Seedance model; each endpoint adds what diverges. */
export const videoNotes = [
    "Generation takes tens of seconds to minutes - these endpoints " +
    "are asynchronous; poll the run rather than blocking on it.",
    "Reference images and videos containing real human faces are " +
    "rejected upstream - use BytePlus digital characters or " +
    "authorized assets instead.",
    "Reference-video runs have upstream minimum-token floors, and " +
    "bill at the vendor's separate reference-video rate; the " +
    "returned usage reflects both automatically.",
    "Content rules that the published JSON Schema cannot express, " +
    "and that Ark enforces itself: at most one first_frame and one " +
    "last_frame image, a last_frame requires a first_frame in the " +
    "same request, and a request that pins either frame must use " +
    'ratio "adaptive" (the output inherits the frame\'s aspect ' +
    "ratio).",
];
