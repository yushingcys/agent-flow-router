// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Community Note",
        summary:
            "Read the community note X shows on any public X (Twitter) post, by post URL: whether the post carries a note, the note's text, and the full links the note cites.",
        description:
            "Read the community note X shows on any public X (Twitter) post, by post URL: whether the post carries a note, the note's text, and the full links the note cites.",
        docsUrl: "https://getanyapi.com/api/x-twitter/community-notes",
        categories: ["twitter"],
    },
    endpoint: "/twitter.community_notes",
    request: { method: "POST", path: "/v1/run/twitter.community_notes" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00049 },
            label: "request",
        },
    },
});
