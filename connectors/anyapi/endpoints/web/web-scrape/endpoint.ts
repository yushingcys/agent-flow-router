// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Web Scrape",
        summary:
            "Scrape any web page and get its content back as clean Markdown (or HTML, or raw HTML) plus title and metadata.",
        description:
            "Scrape any web page and get its content back as clean Markdown (or HTML, or raw HTML) plus title and metadata.",
        docsUrl: "https://getanyapi.com/api/web/scrape",
        categories: ["web-extraction"],
    },
    endpoint: "/web.scrape",
    request: { method: "POST", path: "/v1/run/web.scrape" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0007 },
            label: "request",
        },
    },
});
