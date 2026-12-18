// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Reddit Avatar",
        summary:
            "Get a Reddit user's profile picture URL, karma, and account age by username.",
        description:
            "Get a Reddit user's profile picture URL, karma, and account age by username. The cheapest Reddit user lookup; use reddit.profile for bio, trophies, and post and comment counts.",
        docsUrl: "https://getanyapi.com/api/reddit/avatar",
        categories: ["reddit"],
    },
    endpoint: "/reddit.avatar",
    request: { method: "POST", path: "/v1/run/reddit.avatar" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
