// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Google Maps Directions",
        summary:
            "Get Google Maps directions between two places by car, transit, walking or bicycle: the resolved start and end points, and up to three route alternatives with distance, duration, live traffic time, ...",
        description:
            "Get Google Maps directions between two places by car, transit, walking or bicycle: the resolved start and end points, and up to three route alternatives with distance, duration, live traffic time, tolls, transit fare and transfers, and turn-by-turn steps.",
        docsUrl: "https://getanyapi.com/api/maps/directions",
        categories: ["maps"],
    },
    endpoint: "/maps.directions",
    request: { method: "POST", path: "/v1/run/maps.directions" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
            label: "request",
        },
    },
});
