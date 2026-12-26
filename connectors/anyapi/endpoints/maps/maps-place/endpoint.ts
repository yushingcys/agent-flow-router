// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Google Maps Place Lookup",
        summary:
            "Look up a place on Google Maps by name or search query (optionally scoped to a location) and get the best-matching place with available address, contact, rating, and coordinate details as normalize...",
        description:
            "Look up a place on Google Maps by name or search query (optionally scoped to a location) and get the best-matching place with available address, contact, rating, and coordinate details as normalized JSON. If no place has that name, the result can be Google's closest match, a different business: compare the returned name before you rely on it.",
        docsUrl: "https://getanyapi.com/api/maps/place",
        categories: ["maps"],
    },
    endpoint: "/maps.place",
    request: { method: "POST", path: "/v1/run/maps.place" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00014 },
            label: "request",
        },
    },
});
