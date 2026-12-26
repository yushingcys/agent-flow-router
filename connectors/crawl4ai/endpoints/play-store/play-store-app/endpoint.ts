// Mirrors https://api.crawl4ai.com/tools/play-store-app, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    app: z.string().min(1).describe(
        "`app` is the Play URL or the package id (com.whatsapp)",
    ),
    gl: z.string().describe(
        "`gl` the store country that sets price and currency (us). " +
            "Default us.",
    ).optional(),
    hl: z.string().describe(
        "`hl` the page language (en). Default en.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Google Play App",
        summary:
            "Read one Google Play app: installs, rating, price and developer.",
        description:
            "One Android app on Google Play as one row: name, developer and " +
            "contacts, rating with counts and the star histogram, installs " +
            "(the shown band and the exact count), price and currency, ads " +
            "and in-app purchases, category, content rating, release and " +
            "update dates, version, minimum Android, description, what's " +
            "new, icon and screenshots. `app` is the Play URL or the " +
            "package id (com.whatsapp); `hl` the page language (en); `gl` " +
            "the store country that sets price and currency (us). About 1 " +
            "s.",
        docsUrl: "https://crawl4ai.com/tools/play-store-app",
        categories: ["app-stores"],
        notes: [
            "Rows carry: app_id, url, name, summary, developer, rating, " +
            "rating_count, review_count, rating_histogram, installs, " +
            "installs_min, installs_exact, price, currency, is_free, " +
            "contains_ads, in_app_purchases, in_app_price_range, category, " +
            "category_id, content_rating, released, updated, version, " +
            "min_android, description, whats_new, icon, header_image, " +
            "screenshots, privacy_policy.",
        ],
    },
    endpoint: "/play-store/app",
    request: { method: "POST", path: "/tools/play-store-app" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 4940 } }),
    },
});
