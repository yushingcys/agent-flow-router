import { defineEndpoint } from "@shared/core";

/** `GET /v1/projects/-/platforms/imessage` */
export default defineEndpoint({
    meta: {
        displayName: "Get iMessage Setup",
        summary: "Read how many iMessage contacts your workspace can have.",
        description:
            "Read the iMessage setup of your workspace: shared or dedicated " +
            "lines, and the most contacts it can hold.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/platforms/get-project-imessage-platform",
        categories: ["agentic-messaging"],
    },
    endpoint: "/platforms/imessage",
    request: { method: "GET", path: "/v1/projects/-/platforms/imessage" },
    resources: { reads: [{ id: "photon/project" }] },
});
