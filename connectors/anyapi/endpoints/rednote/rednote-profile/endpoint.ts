// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI RedNote (Xiaohongshu) Profile",
        summary:
            "Look up a RedNote (Xiaohongshu) profile by user ID and return normalized profile details.",
        description:
            "Look up a RedNote (Xiaohongshu) profile by user ID and return normalized profile details.",
        docsUrl: "https://getanyapi.com/api/rednote/profile",
        categories: ["xiaohongshu"],
    },
    endpoint: "/rednote.profile",
    request: { method: "POST", path: "/v1/run/rednote.profile" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.012 },
            label: "request",
        },
    },
});
