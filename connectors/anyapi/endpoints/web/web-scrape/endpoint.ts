// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Scrape Markdown",
        summary:
            "Scrape any URL into clean Markdown: a web page's content as LLM-ready Markdown or HTML, with title and metadata, or the text of a PDF.",
        description:
            "Scrape any URL into clean Markdown: a web page's content as LLM-ready Markdown or HTML, with title and metadata, or the text of a PDF.",
        docsUrl: "https://getanyapi.com/api/web/scrape",
        categories: ["web-extraction"],
    },
    endpoint: "/web.scrape",
    request: { method: "POST", path: "/v1/run/web.scrape" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00063 },
            label: "request",
        },
    },
});
