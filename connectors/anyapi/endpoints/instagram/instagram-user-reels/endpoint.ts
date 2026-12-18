// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram User Reels",
        summary:
            "List an Instagram account's reels by handle with cursor pagination (caption, plays, likes, comments).",
        description:
            "List an Instagram account's reels by handle with cursor pagination (caption, plays, likes, comments).",
        docsUrl: "https://getanyapi.com/api/instagram/user-reels",
        categories: ["instagram"],
        notes: ["Send at least one of: handle, userId."],
    },
    endpoint: "/instagram.user_reels",
    request: { method: "POST", path: "/v1/run/instagram.user_reels" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0008 },
            label: "request",
        },
    },
});
