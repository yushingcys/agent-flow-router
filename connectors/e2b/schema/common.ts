import { z } from "zod";
import type {
    HookLogger,
    Json,
    LifecycleOutcome,
    LifecycleStartData,
    LifecycleUtils,
} from "@shared/core";

/** Path params of every sandbox-scoped route. */
export const zSandboxPath = z.object({
    id: z.string().min(1).describe(
        "The id of a sandbox YOU OWN (`sandboxID` from /sandboxes or " +
            "/list-sandboxes).",
    ),
}).strict();

export const zFilePath = z.string().min(1).describe(
    "File path in the sandbox: absolute, or relative to the home directory " +
        "(/home/user).",
);

/** Body of `POST /execute`, under our names for the two shared knobs. */
export const zRunCodeBody = z.object({
    code: z.string().min(1).describe("The source to run."),
    language: z.enum([
        "python",
        "javascript",
        "typescript",
        "r",
        "java",
        "bash",
    ]).describe("The language of `code`. Default python.").optional(),
    envVars: z.record(z.string(), z.string()).describe(
        "Environment variables for this run.",
    ).optional(),
    timeoutSeconds: z.number().int().min(1).max(300).describe(
        "Stop the code after this many seconds.",
    ).optional(),
}).strict();

/**
 * Run one snippet - the shared body of /run-code and
 * /sandboxes/{id}/run-code, told apart by the gated sandbox:
 *   - none: create a throwaway sandbox, run, delete it, and record its
 *     running time for the meter;
 *   - owned: connect (which resumes a paused one and can only extend its
 *     timeout), run, and leave it running.
 *
 * Every line of the answer is `{type, ...}`: stdout, stderr, result, error,
 * number_of_executions, end_of_execution. The body arrives whole, so when
 * the time limit cuts it off its partial output is gone; the server
 * interrupts the code once the connection closes.
 */
export const startRunCode = async (
    { data, utils, logger }: {
        data: LifecycleStartData;
        utils: LifecycleUtils;
        logger: HookLogger;
    },
): Promise<LifecycleOutcome> => {
    const $ = utils.json;
    const body = (data.input.body ?? {}) as Record<string, Json>;
    const limit = Number(body.timeoutSeconds);
    const owned = data.resources?.id;
    const box = owned === undefined
        ? await utils.http({
            method: "POST",
            path: "/v2/sandboxes",
            body: {
                templateID: "code-interpreter-v1",
                // the sandbox kills itself if this run dies before it can
                timeout: limit + 30,
                allow_internet_access: body.allowInternetAccess !== false,
                network: { allowPublicTraffic: false },
            },
        })
        : await utils.http({
            method: "POST",
            path: "/v2/sandboxes/" + encodeURIComponent(owned.externalId) +
                "/connect",
            body: { timeout: limit + 30 },
        });
    if (box.status < 200 || box.status >= 300) {
        return { kind: "COMPLETED", httpStatus: box.status, output: box.body };
    }
    const id = $.str(box.body, "$.sandboxID");
    const domain = $.optionalGet(box.body, "$.domain");
    const access = $.optionalGet(box.body, "$.envdAccessToken");
    const traffic = $.optionalGet(box.body, "$.trafficAccessToken");
    let ran;
    let timedOut = false;
    try {
        ran = await utils.http({
            method: "POST",
            url: "https://49999-" + id + "." +
                (typeof domain === "string" ? domain : "e2b.app") + "/execute",
            headers: {
                ...(typeof access === "string"
                    ? { "x-access-token": access }
                    : {}),
                ...(typeof traffic === "string"
                    ? { "e2b-traffic-access-token": traffic }
                    : {}),
            },
            body: {
                code: body.code,
                language: body.language ?? "python",
                ...(body.envVars !== undefined
                    ? { env_vars: body.envVars }
                    : {}),
            },
            requestMs: limit * 1000,
        });
    } catch (error) {
        // our own abort is the time limit; anything else is a broken
        // connection, and must not be reported as slow code
        timedOut = /abort/i.test(String(error));
        logger.warn("e2b run got no answer", { error: String(error) });
    }

    let compute: Record<string, number> | undefined;
    if (owned === undefined) {
        const sized = $.optionalNum(box.body, "$.cpuCount") !== undefined &&
                $.optionalNum(box.body, "$.memoryMB") !== undefined
            ? box
            : await utils.http({ method: "GET", path: "/sandboxes/" + id });
        const killed = await utils.http({
            method: "DELETE",
            path: "/sandboxes/" + id,
        });
        // No clock in a fn: the vendor's own `Date` headers bracket the
        // sandbox's life, to the second. Without them, its whole allowance.
        const clock = [box.headers.date, killed.headers.date].map((stamp) => {
            const at = /(\d\d):(\d\d):(\d\d) GMT$/.exec(stamp ?? "");
            return at === null
                ? undefined
                : Number(at[1]) * 3600 + Number(at[2]) * 60 + Number(at[3]);
        });
        const seconds = clock[0] !== undefined && clock[1] !== undefined
            ? Math.min(limit + 30, (clock[1] - clock[0] + 86400) % 86400 + 1)
            : limit + 30;
        compute = {
            vcpuSeconds: seconds * $.num(sized.body, "$.cpuCount"),
            gibSeconds: seconds * $.num(sized.body, "$.memoryMB") / 1024,
        };
    }
    const state = compute === undefined ? {} : { state: { data: compute } };

    if (ran === undefined && !timedOut) {
        return {
            kind: "COMPLETED",
            httpStatus: 502,
            output: { message: "the sandbox did not answer" },
        };
    }
    if (ran !== undefined && (ran.status < 200 || ran.status >= 300)) {
        return { kind: "COMPLETED", httpStatus: ran.status, output: ran.body };
    }
    const lines: Array<Record<string, Json>> = ran === undefined
        ? []
        : typeof ran.body === "string"
        ? ran.body.split("\n").filter((line) => line.trim() !== "").map((
            line,
        ) => JSON.parse(line))
        : [ran.body];
    const texts = ["stdout", "stderr"].map((type) =>
        lines.filter((line) => line.type === type).map((line) =>
            String(line.text ?? "")
        ).join("")
    );
    const failure = lines.find((line) => line.type === "error");
    return {
        kind: "COMPLETED",
        httpStatus: 200,
        output: {
            stdout: texts[0],
            stderr: texts[1],
            // a result lists every format it could have; keep what it has
            results: lines.filter((line) => line.type === "result").map((
                { type, ...formats },
            ) => Object.fromEntries(
                Object.entries(formats).filter(([, value]) => value !== null),
            )),
            error: failure === undefined ? null : {
                name: failure.name ?? null,
                value: failure.value ?? null,
                traceback: failure.traceback ?? null,
            },
            timedOut,
        } as Json,
        ...state,
    };
};
