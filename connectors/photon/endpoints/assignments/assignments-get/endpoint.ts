import { defineEndpoint } from "@shared/core";
import { zAssignmentPath } from "../../../schema/common.ts";

/** `GET /v1/projects/-/platforms/imessage/assignments/{assignmentId}` */
export default defineEndpoint({
    meta: {
        displayName: "Get iMessage Contact",
        summary:
            "Read one iMessage contact: the number they text and whether " +
            "they have texted.",
        description:
            "Read one registered person. `optIn.state` is pending until " +
            "they send their first text, then received: from then on the " +
            "agent can reply.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/shared-line-assignments/get-shared-line-assignment",
        categories: ["agentic-messaging"],
    },
    endpoint: "/assignments/get",
    request: {
        method: "GET",
        path: "/v1/projects/-/platforms/imessage/assignments/{assignmentId}",
    },
    input: { schema: { pathParams: zAssignmentPath } },
    resources: { reads: [{ id: "photon/project" }] },
});
