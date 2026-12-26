// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Basic Profile",
        summary:
            "Fetch an Instagram account's core public profile fields (followers, posts, bio, verification) by user id.",
        description:
            "Fetch an Instagram account's core public profile fields (followers, posts, bio, verification) by user id.",
        docsUrl: "https://getanyapi.com/api/instagram/basic-profile",
        categories: ["instagram"],
    },
    endpoint: "/instagram.basic_profile",
    request: { method: "POST", path: "/v1/run/instagram.basic_profile" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00055 },
            label: "request",
        },
    },
});
