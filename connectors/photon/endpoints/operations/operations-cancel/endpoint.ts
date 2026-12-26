import { defineEndpoint } from "@shared/core";
import { zOperationPath } from "../../../schema/common.ts";

/** `POST /v1/projects/-/platforms/operations/{operationId}/cancel` */
export default defineEndpoint({
    meta: {
        displayName: "Cancel Bot Setup",
        summary: "Withdraw a Telegram bot connection nobody has finished.",
        description:
            "Cancel a pending operation. Works while its `cancellable` is true.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/operations/cancel-operation",
        categories: ["agentic-messaging"],
    },
    endpoint: "/operations/cancel",
    request: {
        method: "POST",
        path: "/v1/projects/-/platforms/operations/{operationId}/cancel",
    },
    input: { schema: { pathParams: zOperationPath } },
    resources: { reads: [{ id: "photon/project" }] },
});
