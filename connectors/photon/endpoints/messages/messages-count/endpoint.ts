import { z } from "zod";
import { defineEndpoint } from "@shared/core";
import {
    zPlatform,
    zSpaceId,
    zTimeBounds,
    zUserId,
} from "../../../schema/common.ts";

/** `GET /v1/projects/-/messages/count` */
export default defineEndpoint({
    meta: {
        displayName: "Count Messages",
        summary: "Count messages matching filters, in total or per day.",
        description: "Count your agent's messages with the same filters as " +
            "/messages/list, by status, and per calendar day when asked.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/messages/count-messages",
        categories: ["agentic-messaging"],
    },
    endpoint: "/messages/count",
    request: { method: "GET", path: "/v1/projects/-/messages/count" },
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
                interval: z.enum(["day"]).describe(
                    "Also count per calendar day.",
                )
                    .optional(),
                timeZone: z.string().min(1).max(100).describe(
                    "IANA time zone of the days, e.g. America/New_York. Default " +
                        "UTC; needs interval.",
                ).optional(),
            }).strict(),
        },
    },
    resources: { reads: [{ id: "photon/project" }] },
});
