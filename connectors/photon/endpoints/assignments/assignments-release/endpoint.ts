import { defineEndpoint } from "@shared/core";
import { zAssignmentPath } from "../../../schema/common.ts";

/** `DELETE /v1/projects/-/platforms/imessage/assignments/{assignmentId}` */
export default defineEndpoint({
    meta: {
        displayName: "Remove iMessage Contact",
        summary:
            "Remove a person from your agent's iMessage line and free their seat.",
        description:
            "Stop routing one person's messages to your agent and free the " +
            "seat. If the same person is added again they get the same " +
            "number, but must text it again before the agent can reply.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/shared-line-assignments/release-shared-line-assignment",
        categories: ["agentic-messaging"],
    },
    endpoint: "/assignments/release",
    request: {
        method: "DELETE",
        path: "/v1/projects/-/platforms/imessage/assignments/{assignmentId}",
    },
    input: { schema: { pathParams: zAssignmentPath } },
    resources: { reads: [{ id: "photon/project" }] },
});
