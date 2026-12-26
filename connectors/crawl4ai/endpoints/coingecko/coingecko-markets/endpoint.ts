// Mirrors https://api.crawl4ai.com/tools/coingecko-markets, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { cursorAlone } from "../../../schema/paging.ts";

export const zBody = z.object({
    coins: z.string().describe(
        "`coins` is a comma list of CoinGecko ids (bitcoin,ethereum) or " +
            "empty for the top coins by market cap",
    ).optional(),
    currency: z.string().describe(
        "`currency` is the quote currency (usd, eur, …). Default usd.",
    ).optional(),
    cursor: z.string().describe(
        "The next_cursor of the page before; send it alone to get the " +
            "next page",
    ).optional(),
    limit: z.number().int().min(1).max(250).describe(
        "The most coins in one answer, 1 to 250, by market cap; the " +
            "answer's next_cursor gets the next ones. Default 20.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Coin Prices",
        summary:
            "Price, market cap, volume and 24-hour change for crypto coins " +
            "from CoinGecko.",
        description:
            "Coin prices from CoinGecko's public API, one row per coin: " +
            "rank, name, symbol, price, 24-hour change in percent, 24-hour " +
            "high and low, market cap, 24-hour volume, all-time high and " +
            "the update time. `coins` is a comma list of CoinGecko ids " +
            "(bitcoin,ethereum) or empty for the top coins by market cap; " +
            "`currency` is the quote currency (usd, eur, …); `limit` up to " +
            "250. Fresh for 60 seconds.",
        docsUrl: "https://crawl4ai.com/tools/coingecko-markets",
        categories: ["token-prices"],
        notes: [
            "Rows carry: rank, name, symbol, price, change_24h, high_24h, " +
            "low_24h, market_cap, volume_24h, ath, updated, id.",
            "For the next page send the answer's `next_cursor` as `cursor`, " +
            "on its own.",
            "Cost in credits ($0.001 each): 1 credit a run.",
        ],
    },
    endpoint: "/coingecko/markets",
    request: { method: "POST", path: "/tools/coingecko-markets" },
    input: { schema: { body: zBody }, toRequest: cursorAlone },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 1000 } }),
    },
});
