import { z } from "zod";
import { defineEndpoint } from "@shared/core";

/** `POST /v1/projects/-/platforms/imessage/assignments` */
export default defineEndpoint({
    meta: {
        displayName: "Add iMessage Contact",
        summary:
            "Give a person an iMessage number they can text your agent on.",
        description:
            "Register one person by the phone number or email they send " +
            "iMessages from. Photon answers with `assignedPhoneNumber`: " +
            "tell the person to text that number from that handle. Once " +
            "they have, your agent can reply to them. Each person gets " +
            "their own number; a workspace has 25 seats.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/shared-line-assignments/create-shared-line-assignment",
        categories: ["agentic-messaging"],
        notes: [
            "The person must text FIRST: `optIn.state` turns from pending " +
            "to received when they do, and only then can the agent send.",
            "Giving `email` sends that address an invitation. Leave it out " +
            "to invite the person yourself.",
        ],
    },
    endpoint: "/assignments/create",
    request: {
        method: "POST",
        path: "/v1/projects/-/platforms/imessage/assignments",
    },
    input: {
        schema: {
            body: z.object({
                handle: z.string().min(3).max(254).describe(
                    "The person's iMessage handle: a phone number in E.164 format, " +
                        "e.g. +14155550123, or an email address.",
                ),
                firstName: z.string().min(1).max(100).describe(
                    "The person's first name, used in the invitation.",
                ).optional(),
                lastName: z.string().min(1).max(100).describe(
                    "The person's last name.",
                ).optional(),
                email: z.string().min(3).max(254).describe(
                    "Send an invitation to this address. Only with the person's " +
                        "consent.",
                ).optional(),
            }).strict(),
        },
    },
    resources: { reads: [{ id: "photon/project" }] },
});
