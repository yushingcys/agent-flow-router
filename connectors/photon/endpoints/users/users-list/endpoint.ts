import { z } from "zod";
import { defineEndpoint } from "@shared/core";
import { zItemPaging, zPlatform, zTimeBounds } from "../../../schema/common.ts";

/** `GET /v1/projects/-/users` */
export default defineEndpoint({
    meta: {
        displayName: "List Users",
        summary:
            "List the people and agent identities your workspace has seen.",
        description:
            "List users with their handle, platform and whether each is a " +
            "person or an agent.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/users/list-users",
        categories: ["agentic-messaging"],
    },
    endpoint: "/users/list",
    request: { method: "GET", path: "/v1/projects/-/users" },
    input: {
        schema: {
            queryParams: z.object({
                platform: zPlatform.optional(),
                ...zTimeBounds,
                ...zItemPaging,
            }).strict(),
        },
    },
    resources: { reads: [{ id: "photon/project" }] },
});
