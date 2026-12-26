import { z } from "zod";
import { defineEndpoint } from "@shared/core";
import { zItemPaging, zTimeBounds } from "../../../schema/common.ts";

/** `GET /v1/projects/-/attachments` */
export default defineEndpoint({
    meta: {
        displayName: "List Attachments",
        summary: "List the files sent and received in your workspace's chats.",
        description: "List files with their name, type, size and time.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/attachments/list-attachments",
        categories: ["agentic-messaging"],
    },
    endpoint: "/attachments/list",
    request: { method: "GET", path: "/v1/projects/-/attachments" },
    input: {
        schema: {
            queryParams: z.object({ ...zTimeBounds, ...zItemPaging }).strict(),
        },
    },
    resources: { reads: [{ id: "photon/project" }] },
});
