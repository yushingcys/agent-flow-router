// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Profile",
        summary:
            "Get a TikTok profile and user info by username: followers, following, likes, video count, bio, and verified status for any public account.",
        description:
            "Get a TikTok profile and user info by username: followers, following, likes, video count, bio, and verified status for any public account.",
        docsUrl: "https://getanyapi.com/api/tiktok/profile",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.profile",
    request: { method: "POST", path: "/v1/run/tiktok.profile" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00012 },
            label: "request",
        },
    },
});
