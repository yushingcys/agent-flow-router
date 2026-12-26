import { defineEndpoint, UsageModelKind } from "@shared/core";
import {
    startRunCode,
    zRunCodeBody,
    zSandboxPath,
} from "../../schema/common.ts";

/** Run a snippet in a sandbox you own. Free: the sandbox bills itself. */
export default defineEndpoint({
    meta: {
        displayName: "Run Code in Sandbox",
        summary:
            "Run code in a sandbox you own; variables, files and packages stay for the next call.",
        description: "Run Python, JavaScript, TypeScript, R, Java or Bash in " +
            "your sandbox and get stdout, stderr, results and any exception " +
            "back. Each language keeps its state between calls, so one call " +
            "can load data and the next can plot it. Resumes a paused " +
            "sandbox and LEAVES IT RUNNING.",
        docsUrl: "https://docs.e2b.dev/code-interpreting/analyze-data-with-ai",
        categories: ["virtual-machines"],
        notes: [
            "Needs a sandbox made from the code-interpreter-v1 template " +
            "(the default); others answer 502.",
            "The run is free; the sandbox's running time is not.",
            "Extends the sandbox's timeout when less than the run's own " +
            "time limit is left.",
        ],
    },
    endpoint: "/sandboxes/{id}/run-code",
    request: { method: "POST", path: "/v2/sandboxes/{id}/connect" },
    input: {
        schema: {
            pathParams: zSandboxPath,
            body: zRunCodeBody.extend({
                timeoutSeconds: zRunCodeBody.shape.timeoutSeconds.unwrap()
                    .default(60),
            }),
        },
    },
    timeouts: { requestMs: 60_000, runMs: 420_000 },
    resources: { uses: [{ id: "e2b/sandbox", key: "$.pathParams.id" }] },
    lifecycle: { start: startRunCode },
    usage: { model: { kind: UsageModelKind.FREE } },
});
