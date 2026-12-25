// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Post Likers",
        summary:
            "List the accounts that liked a public Instagram post, one page of likers per call, with each liker's handle, display name, verified flag and avatar.",
        description:
            "List the accounts that liked a public Instagram post, one page of likers per call, with each liker's handle, display name, verified flag and avatar.",
        docsUrl: "https://getanyapi.com/api/instagram/post-likers",
        categories: ["instagram"],
    },
    endpoint: "/instagram.post_likers",
    request: { method: "POST", path: "/v1/run/instagram.post_likers" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00105 },
            label: "request",
        },
    },
});
