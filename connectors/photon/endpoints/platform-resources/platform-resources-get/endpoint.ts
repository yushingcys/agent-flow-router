import { defineEndpoint } from "@shared/core";
import { zResourcePath } from "../../../schema/common.ts";

/** `GET /v1/projects/-/platforms/resources/{resourceId}` */
export default defineEndpoint({
    meta: {
        displayName: "Get Connected Bot",
        summary: "Read one messaging resource, such as the Telegram bot.",
        description: "Read one resource of your workspace: its type, state, " +
            "abilities and details.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/resources/get-resource",
        categories: ["agentic-messaging"],
    },
    endpoint: "/platform-resources/get",
    request: {
        method: "GET",
        path: "/v1/projects/-/platforms/resources/{resourceId}",
    },
    input: { schema: { pathParams: zResourcePath } },
    resources: { reads: [{ id: "photon/project" }] },
});
