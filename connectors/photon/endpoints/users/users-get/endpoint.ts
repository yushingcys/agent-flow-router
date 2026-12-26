import { z } from "zod";
import { defineEndpoint } from "@shared/core";
import { zUserId } from "../../../schema/common.ts";

/** `GET /v1/projects/-/users/{userId}` */
export default defineEndpoint({
    meta: {
        displayName: "Get User",
        summary: "Read one user: handle, platform, and person or agent.",
        description:
            "Read one user by id, with their classification refreshed.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/users/get-an-user",
        categories: ["agentic-messaging"],
    },
    endpoint: "/users/get",
    request: { method: "GET", path: "/v1/projects/-/users/{userId}" },
    input: { schema: { pathParams: z.object({ userId: zUserId }).strict() } },
    resources: { reads: [{ id: "photon/project" }] },
});
