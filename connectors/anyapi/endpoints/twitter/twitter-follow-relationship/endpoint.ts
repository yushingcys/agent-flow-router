// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Follow Relationship",
        summary:
            "Check whether one public X (Twitter) account follows another and whether the other follows it back, by the two usernames.",
        description:
            "Check whether one public X (Twitter) account follows another and whether the other follows it back, by the two usernames.",
        docsUrl: "https://getanyapi.com/api/x-twitter/follow-relationship",
        categories: ["twitter"],
    },
    endpoint: "/twitter.follow_relationship",
    request: { method: "POST", path: "/v1/run/twitter.follow_relationship" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0003 },
            label: "request",
        },
    },
});
