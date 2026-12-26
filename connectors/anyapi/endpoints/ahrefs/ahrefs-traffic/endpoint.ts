// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Ahrefs Traffic Overview",
        summary:
            "Get the Ahrefs organic traffic overview for a website Ahrefs publishes traffic for (its Top Websites list, mostly larger sites): monthly organic traffic estimate and value, the top 5 keywords it ra...",
        description:
            "Get the Ahrefs organic traffic overview for a website Ahrefs publishes traffic for (its Top Websites list, mostly larger sites): monthly organic traffic estimate and value, the top 5 keywords it ranks for with position and traffic, traffic by country, and a monthly traffic history - as normalized JSON. Other websites return not found. Top pages are not available. For a domain's full ranked-keyword list with search volume and difficulty, use seo.ranked_keywords.",
        docsUrl: "https://getanyapi.com/api/ahrefs/traffic",
        categories: ["seo"],
    },
    endpoint: "/ahrefs.traffic",
    request: { method: "POST", path: "/v1/run/ahrefs.traffic" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    timeouts: { requestMs: 300_000, runMs: 300_000 },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0009 },
            label: "request",
        },
    },
});
