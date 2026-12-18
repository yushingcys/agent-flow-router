// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Facebook Page Photos",
        summary:
            "Fetch recent photos posted by any public Facebook page or profile (image URLs, captions, and dimensions) as normalized JSON.",
        description:
            "Fetch recent photos posted by any public Facebook page or profile (image URLs, captions, and dimensions) as normalized JSON.",
        docsUrl: "https://getanyapi.com/api/facebook/photos",
        categories: ["facebook"],
    },
    endpoint: "/facebook.photos",
    request: { method: "POST", path: "/v1/run/facebook.photos" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
