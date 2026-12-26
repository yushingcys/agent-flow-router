import { z } from "zod";
import { defineEndpoint } from "@shared/core";
import { zListPaging } from "../../../schema/common.ts";

/** `GET /v1/projects/-/platforms/imessage/assignments` */
export default defineEndpoint({
    meta: {
        displayName: "List iMessage Contacts",
        summary:
            "List the people who can text your agent over iMessage, oldest first.",
        description:
            "List the people registered on your agent's iMessage lines: " +
            "their handle, the number each of them texts, and whether they " +
            "have texted yet.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/shared-line-assignments/list-shared-line-assignments",
        categories: ["agentic-messaging"],
    },
    endpoint: "/assignments/list",
    request: {
        method: "GET",
        path: "/v1/projects/-/platforms/imessage/assignments",
    },
    input: {
        schema: {
            queryParams: z.object({
                includeReleased: z.enum(["true", "false"]).describe(
                    "true also lists people who were removed.",
                ).optional(),
                ...zListPaging,
            }).strict(),
        },
    },
    resources: { reads: [{ id: "photon/project" }] },
});
