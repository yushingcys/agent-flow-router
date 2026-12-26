import { z } from "zod";
import { defineEndpoint } from "@shared/core";
import { zPlatform, zUserId } from "../../../schema/common.ts";

/** `POST /v1/projects/-/spaces` */
export default defineEndpoint({
    meta: {
        displayName: "Open Conversation",
        summary: "Get the conversation between your agent and a person.",
        description:
            "Find the conversation between your agent and a person, or open " +
            "it. Use the returned `id` as `spaceId` when you send.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/spaces/create-or-get-a-space",
        categories: ["agentic-messaging"],
        notes: [
            "On iMessage the person must still text the agent first before " +
            "it can send. On Telegram this only finds a chat that exists.",
            "Get a person's user id from their handle with /users/create.",
        ],
    },
    endpoint: "/spaces/create",
    request: { method: "POST", path: "/v1/projects/-/spaces" },
    input: {
        schema: {
            body: z.object({
                platform: zPlatform,
                participantIds: z.array(zUserId).min(1).max(32).describe(
                    "User ids on this platform: the person, and your agent when you " +
                        "know its id.",
                ),
            }).strict(),
        },
    },
    resources: { reads: [{ id: "photon/project" }] },
});
