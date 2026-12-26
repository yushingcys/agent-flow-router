import { z } from "zod";
import { defineEndpoint } from "@shared/core";
import { zAttachmentId, zSpaceId, zUserId } from "../../../schema/common.ts";

/** `POST /v1/projects/-/messages` */
export default defineEndpoint({
    meta: {
        displayName: "Send Message",
        summary:
            "Send a text, a file or a reaction into an iMessage or Telegram " +
            "chat, as your agent.",
        description:
            "Send a message from your agent into a conversation. The person " +
            "must have messaged the agent first. To answer a message, use " +
            "its `space.id` as `spaceId` and its `receivedBy.id` as " +
            "`senderId`.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/messages/send-a-message",
        categories: ["agentic-messaging"],
        notes: [
            "Only send to people who contacted your agent and expect to " +
            "hear from it.",
            "An attachment must already be in your workspace: this " +
            "connector lists and downloads files people sent, but cannot " +
            "upload new ones.",
        ],
    },
    endpoint: "/messages/send",
    request: { method: "POST", path: "/v1/projects/-/messages" },
    input: {
        schema: {
            body: z.object({
                spaceId: zSpaceId,
                senderId: zUserId.describe(
                    "Your agent's own user id in this conversation: `receivedBy.id` " +
                        "of a message it got there.",
                ),
                content: z.union([
                    z.object({
                        type: z.literal("text"),
                        format: z.enum(["plain", "markdown", "xml"]).describe(
                            "How `text` is formatted.",
                        ),
                        text: z.string().min(1),
                    }).strict(),
                    z.object({
                        type: z.literal("attachment"),
                        attachmentId: zAttachmentId,
                        metadata: z.object({
                            caption: z.object({
                                format: z.enum(["plain", "markdown", "xml"]),
                                text: z.string().min(1),
                            }).strict().optional(),
                        }).strict().describe("A caption; Telegram only.")
                            .optional(),
                    }).strict(),
                    z.object({
                        type: z.literal("voice"),
                        attachmentId: zAttachmentId,
                    }).strict(),
                    z.object({
                        type: z.literal("reaction"),
                        reaction: z.string().min(1).describe(
                            "An emoji, or the platform's name of a native reaction.",
                        ),
                        kind: z.enum(["emoji", "native"]).optional(),
                    }).strict(),
                ]).describe("What to send."),
                parentMessageId: z.string().min(1).describe(
                    "The message this one replies to; required for a reaction.",
                ).optional(),
                imessage: z.object({
                    sendEffect: z.enum([
                        "balloons",
                        "celebration",
                        "confetti",
                        "echo",
                        "fireworks",
                        "gentle",
                        "invisibleInk",
                        "lasers",
                        "loud",
                        "love",
                        "shootingStar",
                        "slam",
                        "spotlight",
                    ]).optional(),
                }).strict().describe(
                    "iMessage chats only: a bubble or screen effect.",
                )
                    .optional(),
                telegram: z.object({
                    richMessage: z.boolean().describe(
                        "false sends a regular Telegram message. Default true.",
                    ).optional(),
                    sendAs: z.enum(["file"]).describe(
                        "Send an attachment as a file, not a photo or video.",
                    ).optional(),
                }).strict().describe("Telegram chats only.").optional(),
            }).strict(),
        },
    },
    resources: { reads: [{ id: "photon/project" }] },
});
