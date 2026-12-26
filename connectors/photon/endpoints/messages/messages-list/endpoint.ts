import { z } from "zod";
import { defineEndpoint } from "@shared/core";
import {
    zItemPaging,
    zPlatform,
    zSpaceId,
    zTimeBounds,
    zUserId,
} from "../../../schema/common.ts";

/** `GET /v1/projects/-/messages` */
export default defineEndpoint({
    meta: {
        displayName: "List Messages",
        summary:
            "List your agent's iMessage and Telegram messages, newest first.",
        description:
            "List messages people sent the agent and messages it sent, with " +
            "filters by conversation, direction, platform and time. Use a " +
            "message's `space.id` and `receivedBy.id` to answer it.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/messages/list-messages",
        categories: ["agentic-messaging"],
        notes: [
            "To answer a message, send with `spaceId` = its `space.id` and " +
            "`senderId` = its `receivedBy.id`.",
            "To poll for new messages, pass `direction: received` and " +
            "`createdSince`. Results can lag by a moment.",
        ],
    },
    endpoint: "/messages/list",
    request: { method: "GET", path: "/v1/projects/-/messages" },
    input: {
        schema: {
            queryParams: z.object({
                direction: z.enum(["received", "sent"]).describe(
                    "received: from people; sent: from the agent.",
                ).optional(),
                platform: zPlatform.optional(),
                spaceId: zSpaceId.describe(
                    "Only this conversation. Needs perspectiveUserId or resourceId.",
                ).optional(),
                perspectiveUserId: zUserId.describe(
                    "Only messages this user sent or received; needs spaceId, and " +
                        "cannot be combined with platform or time bounds.",
                ).optional(),
                resourceId: z.string().min(1).describe(
                    "Only messages through this resource, e.g. the Telegram bot.",
                ).optional(),
                includeDeleted: z.boolean().describe(
                    "Include deleted messages. Default true.",
                ).optional(),
                ...zTimeBounds,
                ...zItemPaging,
                pageSize: z.number().int().min(1).max(200).describe(
                    "Messages per page. Default 50.",
                ).optional(),
            }).strict(),
        },
    },
    resources: { reads: [{ id: "photon/project" }] },
});
