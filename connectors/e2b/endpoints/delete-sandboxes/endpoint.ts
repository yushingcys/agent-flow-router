import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zSandboxPath } from "../../schema/common.ts";

/** `DELETE /sandboxes/{id}` - the e2b/sandbox RELEASES anchor. Killed in the
 *  run, so its meter stops now; the resource's own release op is then a
 *  safe repeat (404 is done). */
export default defineEndpoint({
    meta: {
        displayName: "Delete Sandbox",
        summary: "Kill a sandbox you own and delete its files.",
        description: "Stop and delete a sandbox, running or paused, with " +
            "everything in it. Billing ends. Download what you need first.",
        docsUrl: "https://docs.e2b.dev/api-reference/sandboxes/delete-sandbox",
        categories: ["virtual-machines"],
        notes: ["Irreversible: the sandbox's files cannot be recovered."],
    },
    endpoint: "/sandboxes/{id}/delete",
    request: { method: "DELETE", path: "/sandboxes/{id}" },
    input: { schema: { pathParams: zSandboxPath } },
    resources: { releases: [{ id: "e2b/sandbox", key: "$.pathParams.id" }] },
    usage: { model: { kind: UsageModelKind.FREE } },
});
