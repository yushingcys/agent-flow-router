// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI SEO Search Volume",
        summary:
            "Get AnyAPI SEO keyword search volume, CPC, competition, bid estimates, and monthly history as normalized JSON.",
        description:
            "Get AnyAPI SEO keyword search volume, CPC, competition, bid estimates, and monthly history as normalized JSON.",
        docsUrl: "https://getanyapi.com/api/seo/search-volume",
        categories: ["seo"],
    },
    endpoint: "/seo.search_volume",
    request: { method: "POST", path: "/v1/run/seo.search_volume" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.108 },
            label: "request",
        },
    },
});
