import { z } from "zod";
import { defineEndpoint } from "@shared/core";
import { zPlatform, zTimeBounds } from "../../../schema/common.ts";

/** `GET /v1/projects/-/users/count` */
export default defineEndpoint({
    meta: {
        displayName: "Count Users",
        summary: "Count your workspace's users matching filters.",
        description: "Count users with the same filters as /users/list.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/users/count-users",
        categories: ["agentic-messaging"],
    },
    endpoint: "/users/count",
    request: { method: "GET", path: "/v1/projects/-/users/count" },
    input: {
        schema: {
            queryParams: z.object({
                platform: zPlatform.optional(),
                ...zTimeBounds,
            }).strict(),
        },
    },
    resources: { reads: [{ id: "photon/project" }] },
});
