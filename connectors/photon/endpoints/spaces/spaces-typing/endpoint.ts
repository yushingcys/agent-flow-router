import { z } from "zod";
import { defineEndpoint } from "@shared/core";
import { zSpaceId, zUserId } from "../../../schema/common.ts";

/** `POST /v1/projects/-/messages` with `typing` content. */
export default defineEndpoint({
    meta: {
        displayName: "Show Typing Indicator",
        summary:
            "Show or stop the typing dots in a conversation, as your agent.",
        description:
            "Show the person that your agent is preparing an answer, or " +
            "stop showing it. The indicator is temporary and leaves no " +
            "message.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/messages/send-a-message",
        categories: ["agentic-messaging"],
        notes: [
            "On Telegram it disappears by itself after about 5 seconds and " +
            "cannot be stopped early.",
        ],
    },
    endpoint: "/spaces/typing",
    request: { method: "POST", path: "/v1/projects/-/messages" },
    input: {
        schema: {
            body: z.object({
                spaceId: zSpaceId,
                senderId: zUserId.describe(
                    "Your agent's own user id in this conversation.",
                ),
                active: z.boolean().describe(
                    "true shows typing, false stops it.",
                ),
            }).strict(),
        },
        toRequest: ({ data }) => {
            const { active, ...chat } = (data.input.body ?? {}) as Record<
                string,
                string | boolean
            >;
            return {
                ...data.input,
                body: { ...chat, content: { type: "typing", active } },
            };
        },
    },
    resources: { reads: [{ id: "photon/project" }] },
});
