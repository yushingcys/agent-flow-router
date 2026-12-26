// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Redfin Search",
        summary:
            "Run a Redfin map search by URL and get matching home listings (price, address, beds, baths, status) as normalized JSON.",
        description:
            "Run a Redfin map search by URL and get matching home listings (price, address, beds, baths, status) as normalized JSON.",
        docsUrl: "https://getanyapi.com/api/redfin/search",
        categories: ["real-estate"],
    },
    endpoint: "/redfin.search",
    request: { method: "POST", path: "/v1/run/redfin.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00045 },
            label: "request",
        },
    },
});
