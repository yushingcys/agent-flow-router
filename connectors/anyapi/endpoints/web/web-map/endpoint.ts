// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Web Map",
        summary:
            "Map an entire website into a clean list of its URLs (with titles and descriptions) in a single call.",
        description:
            "Map an entire website into a clean list of its URLs (with titles and descriptions) in a single call.",
        docsUrl: "https://getanyapi.com/api/web/map",
        categories: ["web-extraction"],
    },
    endpoint: "/web.map",
    request: { method: "POST", path: "/v1/run/web.map" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
            label: "request",
        },
    },
});
