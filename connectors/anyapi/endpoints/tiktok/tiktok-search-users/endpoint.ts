// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok User Search",
        summary:
            "Search TikTok accounts by keyword (handle, nickname, follower count) with cursor pagination.",
        description:
            "Search TikTok accounts by keyword (handle, nickname, follower count) with cursor pagination.",
        docsUrl: "https://getanyapi.com/api/tiktok/search-users",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.search_users",
    request: { method: "POST", path: "/v1/run/tiktok.search_users" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0006 },
            label: "request",
        },
    },
});
