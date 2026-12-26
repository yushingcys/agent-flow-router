// Mirrors https://api.crawl4ai.com/tools/app-store-search, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    country: z.string().describe(
        "`country` is the two-letter store (us, gb, de, …). Default us.",
    ).optional(),
    limit: z.number().int().min(1).max(50).describe(
        "`limit` is how many apps, 1 to 50. Default 10.",
    ).optional(),
    query: z.string().min(1).describe(
        "`query` is the search words",
    ),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "App Store Search",
        summary: "Search the App Store for apps by keyword.",
        description:
            "The iPhone/iPad apps Apple's App Store returns for a search, " +
            "one row per app, in Apple's order: name, developer, price and " +
            "currency, rating and rating count, categories, age rating, " +
            "size, the current version with its date and release notes, " +
            "first release date, minimum iOS, languages, description, icon, " +
            "screenshots and the store link (the same columns as " +
            "app-store-app). `query` is the search words; `country` is the " +
            "two-letter store (us, gb, de, …); `limit` is how many apps, 1 " +
            "to 50. About 1 s.",
        docsUrl: "https://crawl4ai.com/tools/app-store-search",
        categories: ["app-stores"],
        notes: [
            "Rows carry: app_id, name, bundle_id, developer, developer_id, " +
            "developer_url, developer_website, price, currency, rating, " +
            "rating_count, category, categories, content_rating, " +
            "content_advisories, size_bytes, version, version_released_at, " +
            "release_notes, released_at, minimum_os, languages, " +
            "description, icon, screenshots_iphone, screenshots_ipad, url.",
            "Cost in credits ($0.001 each): 1 credit a run.",
        ],
    },
    endpoint: "/app-store/search",
    request: { method: "POST", path: "/tools/app-store-search" },
    input: { schema: { body: zBody } },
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
