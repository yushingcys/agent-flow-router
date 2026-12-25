// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Facebook Ad Details",
        summary:
            "Look up a single Meta Ad Library ad by ID or URL and get the advertiser, creative text, call-to-action, platforms, and run dates as clean JSON.",
        description:
            "Look up a single Meta Ad Library ad by ID or URL and get the advertiser, creative text, call-to-action, platforms, and run dates as clean JSON.",
        docsUrl: "https://getanyapi.com/api/facebook/ad-details",
        categories: ["facebook"],
        notes: ["Send exactly one of: id, url."],
    },
    endpoint: "/facebook.ad_details",
    request: { method: "POST", path: "/v1/run/facebook.ad_details" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00112 },
            label: "request",
        },
    },
});
