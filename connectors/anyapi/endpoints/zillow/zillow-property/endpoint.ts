// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Zillow Property",
        summary:
            "Fetch full details for a single Zillow property listing by URL (price, facts and features, photos, and price/tax history).",
        description:
            "Fetch full details for a single Zillow property listing by URL (price, facts and features, photos, and price/tax history).",
        docsUrl: "https://getanyapi.com/api/zillow/property",
        categories: ["real-estate"],
    },
    endpoint: "/zillow.property",
    request: { method: "POST", path: "/v1/run/zillow.property" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0008 },
            label: "request",
        },
    },
});
