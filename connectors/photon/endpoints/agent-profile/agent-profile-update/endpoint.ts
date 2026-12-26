import { z } from "zod";
import { defineEndpoint } from "@shared/core";

/** `PATCH /v1/projects/-/agent-profile` */
export default defineEndpoint({
    meta: {
        displayName: "Rename Agent",
        summary: "Change the name people see for your agent.",
        description:
            "Set your agent's first name, last name or both. What you leave " +
            "out keeps its value.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/agent-profile/update-agent-profile",
        categories: ["agentic-messaging"],
    },
    endpoint: "/agent-profile/update",
    request: { method: "PATCH", path: "/v1/projects/-/agent-profile" },
    input: {
        schema: {
            body: z.object({
                firstName: z.string().min(1).max(128).describe(
                    "The agent's first name.",
                ).optional(),
                lastName: z.string().min(1).max(128).nullable().describe(
                    "The agent's last name; null clears it.",
                ).optional(),
            }).strict(),
        },
    },
    resources: { reads: [{ id: "photon/project" }] },
});
