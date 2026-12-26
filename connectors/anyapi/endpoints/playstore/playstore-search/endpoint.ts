// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Google Play Search",
        summary:
            "Search Google Play for Android apps by keyword, in any store country: package name, title, developer, rating, installs, price, and category for each result.",
        description:
            "Search Google Play for Android apps by keyword, in any store country: package name, title, developer, rating, installs, price, and category for each result.",
        docsUrl: "https://getanyapi.com/api/playstore/search",
        categories: ["app-stores"],
    },
    endpoint: "/playstore.search",
    request: { method: "POST", path: "/v1/run/playstore.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00045 },
            label: "request",
        },
    },
});
