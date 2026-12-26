// Mirrors https://api.crawl4ai.com/tools/app-store-app, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    app: z.string().min(1).describe(
        "`app` is the App Store URL or the app's numeric id (the number " +
            "after /id)",
    ),
    country: z.string().describe(
        "`country` is the two-letter store (us, gb, de, …): price, " +
            "rating and text follow it. Default us.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "App Store App",
        summary:
            "Read one App Store app: developer, price, rating, version and " +
            "release notes.",
        description:
            "One iPhone/iPad app on Apple's App Store as one row: name, " +
            "developer, price and currency, rating and rating count, " +
            "categories, age rating, size, the current version with its " +
            "date and release notes, first release date, minimum iOS, " +
            "languages, description, icon and screenshots. `app` is the App " +
            "Store URL or the app's numeric id (the number after /id); " +
            "`country` is the two-letter store (us, gb, de, …): price, " +
            "rating and text follow it. About 1 s.",
        docsUrl: "https://crawl4ai.com/tools/app-store-app",
        categories: ["app-stores"],
        notes: [
            "Rows carry: app_id, name, bundle_id, developer, developer_id, " +
            "developer_url, developer_website, price, currency, rating, " +
            "rating_count, category, categories, content_rating, " +
            "content_advisories, size_bytes, version, version_released_at, " +
            "release_notes, released_at, minimum_os, languages, " +
            "description, icon, screenshots_iphone, screenshots_ipad, url.",
        ],
    },
    endpoint: "/app-store/app",
    request: { method: "POST", path: "/tools/app-store-app" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 1440 } }),
    },
});
