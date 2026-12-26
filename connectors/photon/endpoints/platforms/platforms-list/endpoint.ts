import { defineEndpoint } from "@shared/core";

/** `GET /v1/projects/-/platforms` */
export default defineEndpoint({
    meta: {
        displayName: "List Messaging Platforms",
        summary: "List the messaging platforms Photon supports.",
        description:
            "List the platform types available to your workspace with their " +
            "names. This connector covers iMessage and Telegram.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/platforms/list-project-platforms",
        categories: ["agentic-messaging"],
    },
    endpoint: "/platforms/list",
    request: { method: "GET", path: "/v1/projects/-/platforms" },
    resources: { reads: [{ id: "photon/project" }] },
});
