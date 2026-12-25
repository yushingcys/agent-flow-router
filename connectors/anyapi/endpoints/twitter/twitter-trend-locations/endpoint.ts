// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Trend Locations",
        summary:
            "List every place X (Twitter) publishes trends for, worldwide, by country and by city, each with its X location id (WOEID); pass a location name to twitter.trends as its location.",
        description:
            "List every place X (Twitter) publishes trends for, worldwide, by country and by city, each with its X location id (WOEID); pass a location name to twitter.trends as its location.",
        docsUrl: "https://getanyapi.com/api/x-twitter/trend-locations",
        categories: ["twitter"],
    },
    endpoint: "/twitter.trend_locations",
    request: { method: "POST", path: "/v1/run/twitter.trend_locations" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0003 },
            label: "request",
        },
    },
});
