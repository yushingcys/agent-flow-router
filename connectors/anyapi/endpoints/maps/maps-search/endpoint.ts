// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Google Maps Search",
        summary:
            "Search Google Maps places and local businesses by query and location: name, rating, address, and contact details, up to 20 places per call.",
        description:
            "Search Google Maps places and local businesses by query and location: name, rating, address, and contact details, up to 20 places per call.",
        docsUrl: "https://getanyapi.com/api/maps/search",
        categories: ["maps"],
    },
    endpoint: "/maps.search",
    request: { method: "POST", path: "/v1/run/maps.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00012 },
            label: "request",
        },
    },
});
