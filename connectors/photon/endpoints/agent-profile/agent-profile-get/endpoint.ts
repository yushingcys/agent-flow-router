import { defineEndpoint } from "@shared/core";

/** `GET /v1/projects/-/agent-profile` */
export default defineEndpoint({
    meta: {
        displayName: "Read Agent Persona",
        summary: "Read the name and avatar people see for your agent.",
        description: "Read your agent's first name, last name and avatar.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/agent-profile/get-agent-profile",
        categories: ["agentic-messaging"],
    },
    endpoint: "/agent-profile/get",
    request: { method: "GET", path: "/v1/projects/-/agent-profile" },
    resources: { reads: [{ id: "photon/project" }] },
});
