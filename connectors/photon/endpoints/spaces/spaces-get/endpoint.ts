import { z } from "zod";
import { defineEndpoint } from "@shared/core";
import { zSpaceId } from "../../../schema/common.ts";

/** `GET /v1/projects/-/spaces/{spaceId}` */
export default defineEndpoint({
    meta: {
        displayName: "Get Conversation",
        summary:
            "Read one conversation: platform, kind, participants and read state.",
        description: "Read one conversation of your agent by its id.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/spaces/get-a-space",
        categories: ["agentic-messaging"],
    },
    endpoint: "/spaces/get",
    request: { method: "GET", path: "/v1/projects/-/spaces/{spaceId}" },
    input: { schema: { pathParams: z.object({ spaceId: zSpaceId }).strict() } },
    resources: { reads: [{ id: "photon/project" }] },
});
