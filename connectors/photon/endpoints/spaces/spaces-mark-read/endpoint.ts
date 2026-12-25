import { z } from "zod";
import { defineEndpoint } from "@shared/core";
import { zSpaceId } from "../../../schema/common.ts";

/** `POST /v1/projects/-/spaces/{spaceId}/read` */
export default defineEndpoint({
    meta: {
        displayName: "Mark Conversation Read",
        summary: "Send a read receipt for a direct iMessage chat.",
        description:
            "Mark a direct chat as read, so the person sees that your agent " +
            "has read their messages.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/spaces/mark-a-space-as-read",
        categories: ["agentic-messaging"],
        notes: [
            "Direct chats only; groups do not support it.",
        ],
    },
    endpoint: "/spaces/mark-read",
    request: { method: "POST", path: "/v1/projects/-/spaces/{spaceId}/read" },
    input: { schema: { pathParams: z.object({ spaceId: zSpaceId }).strict() } },
    resources: { reads: [{ id: "photon/project" }] },
});
