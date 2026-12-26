// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Walmart Store",
        summary:
            "Look up one physical Walmart store by its store number and get its name, format, phone, street address, coordinates and weekly opening hours, in one normalized response.",
        description:
            "Look up one physical Walmart store by its store number and get its name, format, phone, street address, coordinates and weekly opening hours, in one normalized response.",
        docsUrl: "https://getanyapi.com/api/walmart/store",
        categories: ["walmart"],
    },
    endpoint: "/walmart.store",
    request: { method: "POST", path: "/v1/run/walmart.store" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});
