import { defineProvider, presets } from "@shared/core";

/**
 * E2B (e2b.dev) - Firecracker microVM sandboxes for AI-generated code:
 * control plane `https://api.e2b.app` with `X-API-Key` (OpenAPI
 * e2b-dev/E2B `spec/openapi.yml`, read 2026-12-25), plus two HTTP services
 * inside each sandbox, reached at `https://{port}-{sandboxID}.{domain}`:
 *   - 49999, the Code Interpreter: `POST /execute` answers one JSON object
 *     per line and closes when the code ends
 *     (e2b-dev/code-interpreter `template/server`);
 *   - 49983, envd: `GET` / `POST /files` (`spec/envd/envd.yaml`).
 * Those hosts are another origin, so the account key never goes to them;
 * they take the sandbox's own tokens.
 *
 * NOT COVERED: envd's process API (start a shell command, stream its
 * output, a PTY). It is a Connect server stream whose request body is a
 * binary-framed envelope, which the engine's transport (JSON or multipart
 * bodies) cannot send. `language: "bash"` covers ordinary commands, and
 * create and resume return `envdAccessToken`, with which the caller's own
 * E2B SDK attaches to that one sandbox without an account key.
 *
 * POOLED TENANCY: one E2B project serves every workspace. A sandbox is an
 * OWNED RESOURCE, every sandbox route is gated on its id, and
 * `GET /v2/sandboxes` (every tenant's) is never relayed. Inputs that name
 * project-wide objects are not accepted: private templates, volumes, stored
 * secrets, IAM and network transform rules.
 *
 * RATE CARD (docs.e2b.dev/faq/calculate-sandbox-price, read 2026-12-25):
 * $0.000014 per vCPU-second and $0.0000045 per GiB-second while a sandbox
 * runs; paused and killed sandboxes are free, disk is included.
 */
export default defineProvider({
    name: "e2b",
    meta: {
        displayName: "E2B",
        summary:
            "Secure cloud sandboxes for running AI-generated code, once or in a machine you keep.",
        description: "Run Python, JavaScript, TypeScript, R, Java or Bash in " +
            "an isolated cloud sandbox: once, with the result back in the " +
            "same call, or in a sandbox you own that keeps its variables, " +
            "files and packages between calls and can be paused and resumed. " +
            "Charts come back as images, files move in and out, and compute " +
            "is billed per second only while a sandbox runs.",
        homepageUrl: "https://e2b.dev",
        docsUrl: "https://docs.e2b.dev",
        categories: ["virtual-machines"],
        notes: [
            "Sandboxes are OWNED RESOURCES: sandbox endpoints only operate " +
            "on sandboxes this workspace created - a foreign or unknown id " +
            "is a uniform 404.",
            "Code that fails is NOT an HTTP error: the run is a 200 with " +
            "the exception in `error`.",
        ],
    },
    auth: { inject: presets.auth.header("X-API-Key") },
    request: { baseUrl: "https://api.e2b.app" },
    usage: { credits: { default: { label: "US dollars" } } },
    output: {
        /** `clientID` is a deprecated infrastructure id. */
        fromResponse: ({ data, utils }) =>
            utils.json.omit(data.output, ["clientID"]),
        /** E2B's error body: `{code, message, error_code?}`. */
        fromError: ({ data, utils }) => {
            const message = utils.json.optionalGet(data.output, "$.message");
            const code = utils.json.optionalGet(data.output, "$.error_code");
            return {
                message: typeof message === "string" && message !== ""
                    ? message
                    : "E2B API error",
                ...(typeof code === "string" ? { code } : {}),
                raw: data.output,
            };
        },
    },
});
