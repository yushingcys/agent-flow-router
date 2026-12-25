// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Similar Profiles",
        summary:
            "List the related profiles Instagram's website shows for a public profile, with each account's handle, display name, verified flag and avatar.",
        description:
            "List the related profiles Instagram's website shows for a public profile, with each account's handle, display name, verified flag and avatar. This is Instagram's shorter web list: it often holds only a few accounts and can be empty even for a large profile. For the full list of accounts Instagram suggests as similar, use instagram.suggested_profiles.",
        docsUrl: "https://getanyapi.com/api/instagram/similar-profiles",
        categories: ["instagram"],
    },
    endpoint: "/instagram.similar_profiles",
    request: { method: "POST", path: "/v1/run/instagram.similar_profiles" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00173 },
            label: "request",
        },
    },
});
