// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Twitter Profile",
        summary:
            "Fetch a Twitter/X account's public profile (followers, tweets, bio, verification) by handle.",
        description:
            "Fetch a Twitter/X account's public profile (followers, tweets, bio, verification) by handle.",
        docsUrl: "https://getanyapi.com/api/x-twitter/profile",
        categories: ["twitter"],
    },
    endpoint: "/twitter.profile",
    request: { method: "POST", path: "/v1/run/twitter.profile" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00012 },
            label: "request",
        },
    },
});
