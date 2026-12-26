// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Reddit Trending Searches",
        summary:
            "Get the searches trending on Reddit right now, as shown under Reddit's search box.",
        description:
            "Get the searches trending on Reddit right now, as shown under Reddit's search box.",
        docsUrl: "https://getanyapi.com/api/reddit/trending-searches",
        categories: ["reddit"],
    },
    endpoint: "/reddit.trending_searches",
    request: { method: "POST", path: "/v1/run/reddit.trending_searches" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
