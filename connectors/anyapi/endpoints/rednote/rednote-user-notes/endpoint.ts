// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI RedNote (Xiaohongshu) User Notes",
        summary:
            "List notes posted by a RedNote (Xiaohongshu) user and return normalized note records with pagination.",
        description:
            "List notes posted by a RedNote (Xiaohongshu) user and return normalized note records with pagination.",
        docsUrl: "https://getanyapi.com/api/rednote/user-notes",
        categories: ["xiaohongshu"],
    },
    endpoint: "/rednote.user_notes",
    request: { method: "POST", path: "/v1/run/rednote.user_notes" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.012 },
            label: "request",
        },
    },
});
