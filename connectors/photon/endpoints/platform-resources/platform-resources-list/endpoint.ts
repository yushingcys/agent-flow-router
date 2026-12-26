import { z } from "zod";
import { defineEndpoint } from "@shared/core";
import { zListPaging } from "../../../schema/common.ts";

/** `GET /v1/projects/-/platforms/resources` */
export default defineEndpoint({
    meta: {
        displayName: "List Connected Bots",
        summary:
            "List your workspace's messaging resources, such as its Telegram bot.",
        description:
            "List the resources your workspace holds with their state and " +
            "details.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/resources/list-resources",
        categories: ["agentic-messaging"],
    },
    endpoint: "/platform-resources/list",
    request: { method: "GET", path: "/v1/projects/-/platforms/resources" },
    input: {
        schema: {
            queryParams: z.object({
                ability: z.enum(["imessage", "telegram"]).describe(
                    "Only resources that can do this now.",
                ).optional(),
                type: z.enum(["telegram_bot"]).describe("Only Telegram bots.")
                    .optional(),
                state: z.string().min(1).describe(
                    "Comma-separated states: unallocated, active, retired.",
                ).optional(),
                ...zListPaging,
            }).strict(),
        },
    },
    resources: { reads: [{ id: "photon/project" }] },
});
