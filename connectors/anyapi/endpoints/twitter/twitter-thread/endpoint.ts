// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Tweet Thread",
        summary:
            "Resolve the linear self-thread containing an X (Twitter) post, from its root through the author's linked continuations.",
        description:
            "Resolve the linear self-thread containing an X (Twitter) post, from its root through the author's linked continuations. This excludes replies from other users.",
        docsUrl: "https://getanyapi.com/api/x-twitter/thread",
        categories: ["twitter"],
    },
    endpoint: "/twitter.thread",
    request: { method: "POST", path: "/v1/run/twitter.thread" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00269 },
            label: "request",
        },
    },
});
