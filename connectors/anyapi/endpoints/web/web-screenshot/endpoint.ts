// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Website Screenshot",
        summary: "Capture a real-browser screenshot of any web page URL.",
        description: "Capture a real-browser screenshot of any web page URL.",
        docsUrl: "https://getanyapi.com/api/web/screenshot",
        categories: ["web-extraction"],
    },
    endpoint: "/web.screenshot",
    request: { method: "POST", path: "/v1/run/web.screenshot" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0013 },
            label: "request",
        },
    },
});
