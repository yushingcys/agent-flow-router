import { z } from "zod";
import { defineEndpoint } from "@shared/core";

/** `GET /v1/projects/-/messages/{messageId}` */
export default defineEndpoint({
    meta: {
        displayName: "Get Message",
        summary: "Read one message with its content and delivery status.",
        description:
            "Read one message: who sent it, its content, and how far its " +
            "delivery got (dispatched, accepted, delivered or failed).",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/messages/get-a-message",
        categories: ["agentic-messaging"],
    },
    endpoint: "/messages/get",
    request: { method: "GET", path: "/v1/projects/-/messages/{messageId}" },
    input: {
        schema: {
            pathParams: z.object({
                messageId: z.string().min(1).describe(
                    "A message id (`pho_msg_...`).",
                ),
            }).strict(),
        },
    },
    resources: { reads: [{ id: "photon/project" }] },
});
