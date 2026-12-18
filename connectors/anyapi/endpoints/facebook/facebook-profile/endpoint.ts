// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Facebook Profile",
        summary:
            "Fetch a Facebook page's public profile (likes, followers, category, about) by URL or handle.",
        description:
            "Fetch a Facebook page's public profile (likes, followers, category, about) by URL or handle.",
        docsUrl: "https://getanyapi.com/api/facebook/profile",
        categories: ["facebook"],
        notes: ["Send at least one of: url, handle."],
    },
    endpoint: "/facebook.profile",
    request: { method: "POST", path: "/v1/run/facebook.profile" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
