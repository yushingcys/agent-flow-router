// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Google Images",
        summary:
            "Run a Google Images search and get structured results: image URLs, dimensions, titles, and source pages.",
        description:
            "Run a Google Images search and get structured results: image URLs, dimensions, titles, and source pages.",
        docsUrl: "https://getanyapi.com/api/google/images",
        categories: ["image-search"],
    },
    endpoint: "/google.images",
    request: { method: "POST", path: "/v1/run/google.images" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});
