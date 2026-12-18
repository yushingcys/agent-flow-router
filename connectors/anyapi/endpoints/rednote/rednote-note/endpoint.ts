// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI RedNote (Xiaohongshu) Note",
        summary:
            "Look up a RedNote (Xiaohongshu) note by note ID and return normalized note details.",
        description:
            "Look up a RedNote (Xiaohongshu) note by note ID and return normalized note details.",
        docsUrl: "https://getanyapi.com/api/rednote/note",
        categories: ["xiaohongshu"],
    },
    endpoint: "/rednote.note",
    request: { method: "POST", path: "/v1/run/rednote.note" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.012 },
            label: "request",
        },
    },
});
