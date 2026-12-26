import { defineEndpoint } from "@shared/core";

/** `DELETE /v1/projects/-/agent-profile/avatar` */
export default defineEndpoint({
    meta: {
        displayName: "Reset Agent Avatar",
        summary: "Put your agent's avatar back to the default image.",
        description:
            "Replace your agent's avatar with its generated default. The " +
            "custom image is discarded.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/agent-profile/reset-agent-avatar",
        categories: ["agentic-messaging"],
    },
    endpoint: "/agent-profile/avatar-reset",
    request: { method: "DELETE", path: "/v1/projects/-/agent-profile/avatar" },
    resources: { reads: [{ id: "photon/project" }] },
});
