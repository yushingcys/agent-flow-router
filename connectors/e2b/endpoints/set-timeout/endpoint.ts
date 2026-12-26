import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zSandboxPath } from "../../schema/common.ts";

/** `POST /sandboxes/{id}/timeout` - replaces the time left. */
export default defineEndpoint({
    meta: {
        displayName: "Set Sandbox Timeout",
        summary: "Change when a sandbox you own ends.",
        description: "Give a running sandbox a new time to live, counted " +
            "from now. It replaces the time that was left, so it can keep " +
            "a sandbox alive or end it sooner.",
        docsUrl:
            "https://docs.e2b.dev/api-reference/sandboxes/set-sandbox-timeout",
        categories: ["virtual-machines"],
    },
    endpoint: "/sandboxes/{id}/timeout",
    request: { method: "POST", path: "/sandboxes/{id}/timeout" },
    input: {
        schema: {
            pathParams: zSandboxPath,
            body: z.object({
                timeout: z.number().int().min(0).max(86_400).describe(
                    "Seconds from now until the sandbox ends.",
                ),
            }).strict(),
        },
    },
    resources: { uses: [{ id: "e2b/sandbox", key: "$.pathParams.id" }] },
    usage: { model: { kind: UsageModelKind.FREE } },
});
