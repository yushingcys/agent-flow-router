// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Reddit Profile",
        summary:
            "Fetch a Reddit user's public profile (karma split, post and comment counts, bio, avatar, account age) by username.",
        description:
            "Fetch a Reddit user's public profile (karma split, post and comment counts, bio, avatar, account age) by username.",
        docsUrl: "https://getanyapi.com/api/reddit/profile",
        categories: ["reddit"],
    },
    endpoint: "/reddit.profile",
    request: { method: "POST", path: "/v1/run/reddit.profile" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0008 },
            label: "request",
        },
    },
});
