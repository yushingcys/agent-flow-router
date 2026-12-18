// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Profile Region",
        summary:
            "Resolve the home region (country) of a TikTok creator by handle.",
        description:
            "Resolve the home region (country) of a TikTok creator by handle.",
        docsUrl: "https://getanyapi.com/api/tiktok/profile-region",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.profile_region",
    request: { method: "POST", path: "/v1/run/tiktok.profile_region" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
