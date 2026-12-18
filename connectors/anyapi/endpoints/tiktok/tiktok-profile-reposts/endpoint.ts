// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Profile Reposts",
        summary:
            "List the videos a TikTok creator has reposted to their profile, with view, like and comment counts and cursor pagination.",
        description:
            "List the videos a TikTok creator has reposted to their profile, with view, like and comment counts and cursor pagination.",
        docsUrl: "https://getanyapi.com/api/tiktok/profile-reposts",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.profile_reposts",
    request: { method: "POST", path: "/v1/run/tiktok.profile_reposts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
