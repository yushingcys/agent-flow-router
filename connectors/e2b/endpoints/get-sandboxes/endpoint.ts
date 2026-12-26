import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zSandboxPath } from "../../schema/common.ts";

/** `GET /sandboxes/{id}` - state, size and end time. */
export default defineEndpoint({
    meta: {
        displayName: "Get Sandbox",
        summary:
            "Read a sandbox you own: running or paused, size, and when it ends.",
        description: "Read one of your sandboxes: its state (running or " +
            "paused), vCPUs, memory and disk, when it started and when it " +
            "ends, and its network settings. A sandbox that was killed or " +
            "reached its timeout answers 404.",
        docsUrl: "https://docs.e2b.dev/api-reference/sandboxes/get-sandbox",
        categories: ["virtual-machines"],
    },
    endpoint: "/sandboxes/{id}",
    request: { method: "GET", path: "/sandboxes/{id}" },
    input: { schema: { pathParams: zSandboxPath } },
    resources: { reads: [{ id: "e2b/sandbox", key: "$.pathParams.id" }] },
    usage: { model: { kind: UsageModelKind.FREE } },
});
