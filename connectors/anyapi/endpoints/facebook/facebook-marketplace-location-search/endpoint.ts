// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Facebook Marketplace Location Search",
        summary:
            "Resolve a place name to Facebook Marketplace locations with coordinates and metadata as normalized JSON.",
        description:
            "Resolve a place name to Facebook Marketplace locations with coordinates and metadata as normalized JSON.",
        docsUrl:
            "https://getanyapi.com/api/facebook/marketplace-location-search",
        categories: ["facebook"],
    },
    endpoint: "/facebook.marketplace_location_search",
    request: {
        method: "POST",
        path: "/v1/run/facebook.marketplace_location_search",
    },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
