// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Post Replies",
        summary:
            "Fetch the replies to any X (Twitter) post URL as structured records: author, text, and engagement.",
        description:
            "Fetch the replies to any X (Twitter) post URL as structured records: author, text, and engagement. An empty result is valid and does not assert whether the target post exists.",
        docsUrl: "https://getanyapi.com/api/x-twitter/replies",
        categories: ["twitter"],
    },
    endpoint: "/twitter.replies",
    request: { method: "POST", path: "/v1/run/twitter.replies" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00045 },
            label: "request",
        },
    },
});
