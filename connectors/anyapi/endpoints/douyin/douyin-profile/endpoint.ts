// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Douyin Profile",
        summary:
            "Look up a public Douyin profile by sec_user_id and return normalized profile statistics.",
        description:
            "Look up a public Douyin profile by sec_user_id and return normalized profile statistics.",
        docsUrl: "https://getanyapi.com/api/douyin/profile",
        categories: ["douyin"],
    },
    endpoint: "/douyin.profile",
    request: { method: "POST", path: "/v1/run/douyin.profile" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
            label: "request",
        },
    },
});
