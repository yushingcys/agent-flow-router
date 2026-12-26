import { z } from "zod";
import { defineEndpoint } from "@shared/core";
import { zPlatform, zTimeBounds, zUserId } from "../../../schema/common.ts";

/** `GET /v1/projects/-/spaces/count` */
export default defineEndpoint({
    meta: {
        displayName: "Count Conversations",
        summary: "Count your agent's conversations matching filters.",
        description:
            "Count conversations with the same filters as /spaces/list.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/spaces/count-spaces",
        categories: ["agentic-messaging"],
    },
    endpoint: "/spaces/count",
    request: { method: "GET", path: "/v1/projects/-/spaces/count" },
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
            }).strict(),
        },
    },
    resources: { reads: [{ id: "photon/project" }] },
});
