import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";

/**
 * `POST /v2/sandboxes` - the e2b/sandbox CREATES anchor, a relay of
 * `NewSandboxV2` minus what names project-wide objects (private templates,
 * `volumeMounts`, `iam`, `mcp`, network `rules` and `egressProxy`).
 */
export const zCreateSandboxBody = z.object({
    templateID: z.enum([
        "code-interpreter-v1",
        "base",
        "desktop",
        "claude",
        "codex",
        "amp",
        "opencode",
        "openclaw",
    ]).describe(
        "The public image to start from. code-interpreter-v1 runs code " +
            "through /sandboxes/{id}/run-code; base is plain Linux; desktop " +
            "has a graphical desktop; the others carry a coding agent.",
    ).optional(),
    timeout: z.number().int().min(1).max(86_400).describe(
        "Seconds until the sandbox is killed (or paused, with autoPause). " +
            "It can be extended later.",
    ).optional(),
    autoPause: z.boolean().describe(
        "Pause the sandbox at its timeout instead of killing it, keeping " +
            "its files and memory. Default false.",
    ).optional(),
    allow_internet_access: z.boolean().describe(
        "Whether the sandbox can reach the internet. Default true.",
    ).optional(),
    envVars: z.record(z.string(), z.string()).describe(
        "Environment variables for the sandbox.",
    ).optional(),
    network: z.object({
        allowPublicTraffic: z.boolean().describe(
            "Let anyone who has a sandbox URL reach it. With false, a " +
                "request needs the e2b-traffic-access-token header.",
        ).optional(),
        allowOut: z.array(z.string().min(1)).describe(
            "Destinations the sandbox may reach: CIDR blocks, IP addresses " +
                "or domain names. Wins over denyOut.",
        ).optional(),
        denyOut: z.array(z.string().min(1)).describe(
            "CIDR blocks or IP addresses the sandbox may not reach.",
        ).optional(),
    }).strict().optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Create Sandbox",
        summary:
            "Create an isolated Linux sandbox you keep for running code and files.",
        description: "Create a sandbox owned by this workspace. It starts in " +
            "under a second and keeps its files, packages and variables " +
            "until its timeout, or for as long as you like when paused. The " +
            "returned `sandboxID` is every other sandbox endpoint's `id`. A " +
            "server on port N is reachable at " +
            "https://N-<sandboxID>.e2b.app.",
        docsUrl: "https://docs.e2b.dev/quickstart",
        categories: ["virtual-machines"],
        notes: [
            "This call is free, but the sandbox SPENDS MONEY while it runs: " +
            "$0.000014 per vCPU-second plus $0.0000045 per GiB-second, " +
            "about $0.11 an hour for 2 vCPUs and 512 MB. Paused is free.",
            "To stream shell commands, attach the E2B SDK to this sandbox " +
            "with its `sandboxID`, `envdVersion` and `envdAccessToken`; no " +
            "E2B account is needed.",
            "`envdAccessToken` and `trafficAccessToken` are live " +
            "credentials for this sandbox; do not share them.",
        ],
    },
    endpoint: "/sandboxes",
    request: { method: "POST", path: "/v2/sandboxes" },
    input: {
        schema: {
            body: zCreateSandboxBody.extend({
                templateID: zCreateSandboxBody.shape.templateID.unwrap()
                    .default("code-interpreter-v1"),
                timeout: zCreateSandboxBody.shape.timeout.unwrap().default(300),
                // Anyone with the URL of an open sandbox can run code in it
                // through port 49999, so public is the caller's choice.
                network: zCreateSandboxBody.shape.network.unwrap().extend({
                    allowPublicTraffic: zCreateSandboxBody.shape.network
                        .unwrap().shape.allowPublicTraffic.unwrap()
                        .default(false),
                }).prefault({}),
            }),
        },
    },
    resources: {
        provisions: [{
            id: "e2b/sandbox",
            /** A 2xx without an id is never "nothing provisioned" for a
             *  metered sandbox - the throw is the host's alarm. */
            seed: ({ data, utils }) => {
                const $ = utils.json;
                const id = $.optionalStr(data.output, "$.sandboxID");
                if (id === undefined) {
                    throw new Error("e2b returned success but no sandboxID");
                }
                const body = data.input.body ?? {};
                const cpuCount = $.optionalNum(data.output, "$.cpuCount");
                const memoryMB = $.optionalNum(data.output, "$.memoryMB");
                return {
                    resource: "e2b/sandbox",
                    externalId: id,
                    data: {
                        template: $.str(body, "$.templateID"),
                        timeoutSeconds: $.num(body, "$.timeout"),
                        autoPause: $.optionalGet(body, "$.autoPause") === true,
                        ...(cpuCount !== undefined ? { cpuCount } : {}),
                        ...(memoryMB !== undefined ? { memoryMB } : {}),
                    },
                };
            },
        }],
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
