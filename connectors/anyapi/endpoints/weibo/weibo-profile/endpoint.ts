// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Weibo Profile",
        summary:
            "Fetch a public Weibo profile by user ID with normalized audience and account data.",
        description:
            "Fetch a public Weibo profile by user ID with normalized audience and account data.",
        docsUrl: "https://getanyapi.com/api/weibo/profile",
        categories: ["weibo"],
    },
    endpoint: "/weibo.profile",
    request: { method: "POST", path: "/v1/run/weibo.profile" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
