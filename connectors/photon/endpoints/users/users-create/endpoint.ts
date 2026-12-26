import { z } from "zod";
import { defineEndpoint } from "@shared/core";

/** `POST /v1/projects/-/users` */
export default defineEndpoint({
    meta: {
        displayName: "Get User by Handle",
        summary: "Turn an iMessage phone number or email into a user id.",
        description:
            "Look up a person by the handle they use on iMessage and get " +
            "their user id, creating the record when it is new. This does " +
            "not contact them or give them a number: use " +
            "/assignments/create for that.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/users/create-or-get-a-user",
        categories: ["agentic-messaging"],
        notes: [
            "Telegram users cannot be looked up: they appear when they " +
            "message the bot.",
        ],
    },
    endpoint: "/users/create",
    request: { method: "POST", path: "/v1/projects/-/users" },
    input: {
        schema: {
            body: z.object({
                platform: z.enum(["imessage"]),
                handle: z.string().min(1).max(512).describe(
                    "A phone number in E.164 format, e.g. +14155550123, or an email " +
                        "address.",
                ),
            }).strict(),
        },
    },
    resources: { reads: [{ id: "photon/project" }] },
});
