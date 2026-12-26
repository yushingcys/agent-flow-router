// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI CoinMarketCap Listings",
        summary:
            "Get the current top cryptocurrencies from CoinMarketCap (rank, price, market cap, volume, and 24h change) as normalized JSON.",
        description:
            "Get the current top cryptocurrencies from CoinMarketCap (rank, price, market cap, volume, and 24h change) as normalized JSON.",
        docsUrl: "https://getanyapi.com/api/coinmarketcap/listings",
        categories: ["token-prices"],
    },
    endpoint: "/coinmarketcap.listings",
    request: { method: "POST", path: "/v1/run/coinmarketcap.listings" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});
