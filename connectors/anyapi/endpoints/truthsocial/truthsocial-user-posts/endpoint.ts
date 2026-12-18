// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Truth Social User Posts",
        summary:
            "List a Truth Social account's recent posts by handle - text, engagement (likes, comments, shares), and timestamps as clean JSON.",
        description:
            "List a Truth Social account's recent posts by handle - text, engagement (likes, comments, shares), and timestamps as clean JSON.",
        docsUrl: "https://getanyapi.com/api/truthsocial/user-posts",
        categories: ["truthsocial"],
    },
    endpoint: "/truthsocial.user_posts",
    request: { method: "POST", path: "/v1/run/truthsocial.user_posts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
