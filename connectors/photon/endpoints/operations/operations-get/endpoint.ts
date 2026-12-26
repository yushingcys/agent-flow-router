import { defineEndpoint } from "@shared/core";
import { zOperationPath } from "../../../schema/common.ts";

/** `GET /v1/projects/-/platforms/operations/{operationId}` */
export default defineEndpoint({
    meta: {
        displayName: "Check Setup Status",
        summary: "Check whether a Telegram bot connection has finished.",
        description:
            "Read one operation: pending, running, succeeded, failed or " +
            "cancelled, with its setup link while it waits for a person and " +
            "the bot once it is connected.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/operations/get-operation",
        categories: ["agentic-messaging"],
    },
    endpoint: "/operations/get",
    request: {
        method: "GET",
        path: "/v1/projects/-/platforms/operations/{operationId}",
    },
    input: { schema: { pathParams: zOperationPath } },
    resources: { reads: [{ id: "photon/project" }] },
});
