import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zSandboxPath } from "../../schema/common.ts";

/** `POST /v2/sandboxes/{id}/connect` - resumes a paused sandbox and, for a
 *  running one, only ever extends its timeout. */
export default defineEndpoint({
    meta: {
        displayName: "Resume Sandbox",
        summary:
            "Wake a paused sandbox you own and get its connection details.",
        description: "Resume a paused sandbox exactly where it left off, or " +
            "read the connection details of a running one. Returns its id, " +
            "size and access tokens.",
        docsUrl:
            "https://docs.e2b.dev/api-reference/sandboxes/connect-sandbox-v2",
        categories: ["virtual-machines"],
        notes: [
            "A resumed sandbox is billed again while it runs.",
            "`envdAccessToken` and `trafficAccessToken` are live " +
            "credentials for this sandbox; do not share them.",
        ],
    },
    endpoint: "/sandboxes/{id}/resume",
    request: { method: "POST", path: "/v2/sandboxes/{id}/connect" },
    input: {
        schema: {
            pathParams: zSandboxPath,
            body: z.object({
                timeout: z.number().int().min(1).max(86_400).describe(
                    "Seconds from now until the sandbox ends. Never shortens " +
                        "a running one. Default 300.",
                ).optional(),
                memory: z.boolean().describe(
                    "false reboots the sandbox from its files, ignoring the " +
                        "saved memory. Default true.",
                ).optional(),
            }).strict(),
        },
    },
    resources: { uses: [{ id: "e2b/sandbox", key: "$.pathParams.id" }] },
    usage: { model: { kind: UsageModelKind.FREE } },
});
