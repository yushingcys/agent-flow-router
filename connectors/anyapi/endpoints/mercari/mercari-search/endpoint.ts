// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Mercari Search",
        summary:
            "Search active Mercari US or Japan listings for sale by keyword with optional price-range, condition, category, brand, and sort filters, page by page, with the total result count (price, original pr...",
        description:
            "Unofficial third-party data from AnyAPI, not an official Mercari API. Mercari's terms may prohibit scraping, and results can stop when AnyAPI's sources change. Search active Mercari US or Japan listings for sale by keyword with optional price-range, condition, category, brand, and sort filters, page by page, with the total result count (price, original price, condition, brand, category path, size, seller, image; who pays shipping in Japan). The price excludes buyer fees, and whether shipping is included depends on the listing's shipping terms.",
        docsUrl: "https://getanyapi.com/api/mercari/search",
        categories: ["mercari"],
        notes: [
            "Unofficial third-party data from AnyAPI, not an official Mercari API. Mercari's terms may prohibit scraping, and results can stop when AnyAPI's sources change.",
        ],
    },
    endpoint: "/mercari.search",
    request: { method: "POST", path: "/v1/run/mercari.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.0012 },
            label: "pages",
        },
        estimate: ({ data }) => ({
            counts: { PAGE: data.input.body.pages ?? 1 },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                PAGE: utils.json.optionalNum(data.output, "$.costUsd") === 0
                    ? 0
                    : (data.input.body.pages ?? 1),
            },
        }),
    },
});
