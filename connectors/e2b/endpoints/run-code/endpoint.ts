import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { startRunCode, zRunCodeBody } from "../../schema/common.ts";

/** One snippet in a throwaway sandbox: create, run, delete. Billed for the
 *  sandbox's running time, startup included. */
export default defineEndpoint({
    meta: {
        displayName: "Run Code",
        summary:
            "Run a code snippet in a fresh, isolated cloud sandbox and get its output back.",
        description: "Send source code and get stdout, stderr, results and " +
            "any exception back in one call. Each run gets a new isolated " +
            "sandbox with common data packages (pandas, matplotlib) " +
            "that is destroyed afterwards. The last expression and every " +
            "chart come back in `results`, charts as base64 PNG. Python, " +
            "JavaScript, TypeScript, R, Java and Bash.",
        docsUrl: "https://docs.e2b.dev/code-interpreting/analyze-data-with-ai",
        categories: ["virtual-machines", "developer-tools"],
        notes: [
            "Nothing is kept between runs. To keep variables, files or " +
            "installed packages, create a sandbox and use " +
            "/sandboxes/{id}/run-code.",
            "Billed per second of sandbox time, about $0.00003 a second. " +
            "`timedOut: true` means the code hit `timeoutSeconds`; its " +
            "partial output is lost.",
        ],
    },
    endpoint: "/run-code",
    request: { method: "POST", path: "/v2/sandboxes" },
    input: {
        schema: {
            body: zRunCodeBody.extend({
                timeoutSeconds: zRunCodeBody.shape.timeoutSeconds.unwrap()
                    .default(30),
                allowInternetAccess: z.boolean().describe(
                    "Whether the code can reach the internet. Default true.",
                ).optional(),
            }),
        },
    },
    timeouts: { requestMs: 60_000, runMs: 420_000 },
    lifecycle: { start: startRunCode },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                vcpu: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.SECOND,
                    label: "vCPU seconds",
                    consumes: { credit: "default", amount: 0.000014 },
                },
                memory: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.SECOND,
                    label: "GiB seconds of memory",
                    consumes: { credit: "default", amount: 0.0000045 },
                },
            },
        },
        /** The whole time limit on 2 vCPUs and 1 GiB; the settle uses the
         *  size and the seconds the vendor reports. */
        estimate: ({ data }) => ({
            counts: {
                vcpu: 2 * data.input.body.timeoutSeconds,
                memory: data.input.body.timeoutSeconds,
            },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                vcpu: utils.json.num(
                    data.lifecycle?.state ?? null,
                    "$.data.vcpuSeconds",
                ),
                memory: utils.json.num(
                    data.lifecycle?.state ?? null,
                    "$.data.gibSeconds",
                ),
            },
        }),
    },
});
