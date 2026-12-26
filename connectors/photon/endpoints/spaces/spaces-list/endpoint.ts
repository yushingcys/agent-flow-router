import { z } from "zod";
import { defineEndpoint } from "@shared/core";
import {
    zItemPaging,
    zPlatform,
    zTimeBounds,
    zUserId,
} from "../../../schema/common.ts";

/** `GET /v1/projects/-/spaces` */
export default defineEndpoint({
    meta: {
        displayName: "List Conversations",
        summary: "List your agent's iMessage and Telegram conversations.",
        description:
            "List conversations with their platform, kind (direct or group) " +
            "and participants, filtered by person, platform or time.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/spaces/list-spaces",
        categories: ["agentic-messaging"],
    },
    endpoint: "/spaces/list",
    request: { method: "GET", path: "/v1/projects/-/spaces" },
    input: {
        schema: {
            queryParams: z.object({
                platform: zPlatform.optional(),
                participantId: zUserId.describe(
                    "Only conversations with this user.",
                )
                    .optional(),
                participantHandle: z.string().min(1).max(320).describe(
                    "Only conversations with this phone number or email.",
                ).optional(),
                ...zTimeBounds,
                ...zItemPaging,
                orderBy: z.enum([
                    "created_at",
                    "updated_at",
                    "last_message_created_at",
                ]).describe("What to sort by. Default created_at.").optional(),
            }).strict(),
        },
    },
    resources: { reads: [{ id: "photon/project" }] },
});
