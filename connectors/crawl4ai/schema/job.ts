import type {
    HookLogger,
    Json,
    LifecycleOutcome,
    LifecycleStartData,
    LifecycleStopOutcome,
    LifecycleTickData,
    LifecycleUtils,
} from "@shared/core";

/**
 * The job lifecycle `site` and a scrape batch share, authored once so both
 * settle through the same code. Start posts the tool and keeps
 * `data.job_id`; poll reads `GET /tools/jobs/{id}?include=results` until
 * the job is `done` or `paused`; stopping the run stops the job and settles
 * what it already fetched.
 *
 * `usage.cost` is the whole job's charge, refunds applied. It is put at
 * `usage.credits`, where every synchronous reply has it, so the provider's
 * one evidence fn settles a job too.
 */
export const startJob = async (
    { data, utils }: {
        data: LifecycleStartData;
        utils: LifecycleUtils;
        logger: HookLogger;
    },
): Promise<LifecycleOutcome> => {
    const res = await utils.request({
        headers: { "Idempotency-Key": data.run.runId },
    });
    if (res.status < 200 || res.status >= 300) {
        return {
            kind: "COMPLETED",
            httpStatus: res.status,
            output: res.body,
        };
    }
    const jobId = utils.json.optionalStr(res.body, "$.data.job_id");
    if (jobId === undefined) {
        throw new Error("Crawl4AI started a job but returned no job id");
    }
    return { kind: "RUNNING", state: { externalRunId: jobId } };
};

export const pollJob = async (
    { data, utils }: {
        data: LifecycleTickData;
        utils: LifecycleUtils;
        logger: HookLogger;
    },
): Promise<LifecycleOutcome> => {
    const $ = utils.json;
    const res = await utils.http({
        method: "GET",
        path: "/tools/jobs/" +
            encodeURIComponent(String(data.lifecycle.state.externalRunId)),
        queryParams: { include: "results" },
    });
    if (res.status === 429 || res.status >= 500) {
        // the status read failed, not the job
        return { kind: "RUNNING", pollAfterMs: 15_000 };
    }
    if (res.status < 200 || res.status >= 300) {
        return { kind: "COMPLETED", httpStatus: res.status, output: res.body };
    }
    const status = $.optionalStr(res.body, "$.status");
    if (status !== "done" && status !== "paused") return { kind: "RUNNING" };

    const cost = Number($.get(res.body, "$.usage.cost"));
    if (!Number.isFinite(cost)) {
        throw new Error("Crawl4AI finished a job without a readable cost");
    }
    const inline = $.optionalGet(res.body, "$.results");
    let rows = Array.isArray(inline) ? inline : [];
    // The status carries at most 1.5 MiB; `results_next` is the rest, one
    // JSON object per line, 500 lines a page.
    // ponytail: one page, because both endpoints cap a job at 100 pages;
    // loop on `after` if that cap ever passes 500.
    const next = $.optionalStr(res.body, "$.results_next");
    if (next !== undefined) {
        const rest = await utils.http({ method: "GET", path: next });
        if (rest.status < 200 || rest.status >= 300) {
            throw new Error(
                "Crawl4AI job results answered HTTP " + rest.status,
            );
        }
        // a single line decodes to the row itself, several stay text
        const more: Json[] = typeof rest.body === "string"
            ? rest.body.split("\n").filter((line) => line.trim() !== "")
                .map((line) => JSON.parse(line))
            : rest.body === null
            ? []
            : [rest.body];
        rows = rows.concat(more);
    }
    const reason = $.optionalStr(res.body, "$.paused_reason");
    const counts = $.optionalGet(res.body, "$.counts");
    return {
        kind: "COMPLETED",
        httpStatus: 200,
        output: {
            usage: { credits: cost },
            status,
            ...(reason !== undefined ? { paused_reason: reason } : {}),
            ...(counts !== undefined ? { counts } : {}),
            rows,
        },
    };
};

export const stopJob = async (
    { data, utils }: {
        data: LifecycleTickData;
        utils: LifecycleUtils;
        logger: HookLogger;
    },
): Promise<LifecycleStopOutcome | void> => {
    const jobId = data.lifecycle.state.externalRunId;
    if (jobId === undefined) return;
    const path = "/tools/jobs/" + encodeURIComponent(jobId);
    await utils.http({ method: "DELETE", path });
    const res = await utils.http({
        method: "GET",
        path,
        queryParams: { include: "results" },
    });
    const status = utils.json.optionalStr(res.body, "$.status");
    const cost = Number(utils.json.optionalGet(res.body, "$.usage.cost"));
    if ((status !== "done" && status !== "paused") || !Number.isFinite(cost)) {
        return {
            kind: "UNRESOLVED",
            reason: "Crawl4AI job " + jobId + " has not stopped yet",
        };
    }
    return {
        kind: "COMPLETED",
        httpStatus: 200,
        output: {
            usage: { credits: cost },
            status,
            rows: utils.json.optionalGet(res.body, "$.results") ?? [],
        },
    };
};
