// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI ASOS Search",
        summary:
            "Search ASOS by keyword in any of its 11 country stores with optional sort, price-range, and page filters and get title, price, brand, and colour for each product in one normalized response.",
        description:
            "Unofficial third-party data from AnyAPI, not an official ASOS API. ASOS's terms may prohibit scraping, and results can stop when AnyAPI's sources change. Search ASOS by keyword in any of its 11 country stores with optional sort, price-range, and page filters and get title, price, brand, and colour for each product in one normalized response.",
        docsUrl: "https://getanyapi.com/api/asos/search",
        categories: ["asos"],
        notes: [
            "Unofficial third-party data from AnyAPI, not an official ASOS API. ASOS's terms may prohibit scraping, and results can stop when AnyAPI's sources change.",
        ],
    },
    endpoint: "/asos.search",
    request: { method: "POST", path: "/v1/run/asos.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});
