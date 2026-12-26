import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zSandboxPath } from "../../schema/common.ts";

/** `POST /sandboxes/{id}/pause` - compute billing stops. */
export default defineEndpoint({
    meta: {
        displayName: "Pause Sandbox",
        summary: "Pause a sandbox you own and stop paying for it.",
        description: "Pause a running sandbox: its files and memory are " +
            "saved, running programs freeze where they are, and compute " +
            "billing stops. Resume it with /sandboxes/{id}/resume, or just " +
            "run code in it.",
        docsUrl: "https://docs.e2b.dev/sandbox/persistence",
        categories: ["virtual-machines"],
        notes: ["Answers 503 when it cannot be paused right now; retry."],
    },
    endpoint: "/sandboxes/{id}/pause",
    request: { method: "POST", path: "/sandboxes/{id}/pause" },
    input: {
        schema: {
            pathParams: zSandboxPath,
            body: z.object({
                memory: z.boolean().describe(
                    "false saves only the files: resuming reboots the " +
                        "sandbox and running programs are lost. Default true.",
                ).optional(),
            }).strict(),
        },
    },
    resources: { uses: [{ id: "e2b/sandbox", key: "$.pathParams.id" }] },
    usage: { model: { kind: UsageModelKind.FREE } },
});
