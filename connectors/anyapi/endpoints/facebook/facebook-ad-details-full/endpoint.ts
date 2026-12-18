// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Facebook Ad Creative Details",
        summary:
            "Pull one Meta Ad Library ad with its creative: every carousel variant, image and video URL, headline, body, and call to action.",
        description:
            "Pull one Meta Ad Library ad with its creative: every carousel variant, image and video URL, headline, body, and call to action.",
        docsUrl: "https://getanyapi.com/api/facebook/ad-details-full",
        categories: ["facebook"],
    },
    endpoint: "/facebook.ad_details_full",
    request: { method: "POST", path: "/v1/run/facebook.ad_details_full" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00462 },
            label: "request",
        },
    },
});
