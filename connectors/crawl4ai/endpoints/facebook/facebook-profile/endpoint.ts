// Mirrors https://api.crawl4ai.com/tools/facebook-profile, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    profile: z.string().min(1).describe(
        "The name after facebook.com/, profile.php?id=<number>, or the URL.",
    ),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 30.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Facebook Profile",
        summary:
            "Read one public Facebook page or profile: followers, intro, " +
            "website and contact details.",
        description:
            "One public Facebook profile or page: name, ids, category, " +
            "intro, followers, website, e-mail, phone, address, rating, " +
            "place, photos, verified badge, creation date, ad status and " +
            "owner. Takes about 3 to 13 s. A deleted, private or " +
            "age-restricted profile gives no row and no charge. If the page " +
            "fails, a slower source answers.",
        docsUrl: "https://crawl4ai.com/tools/facebook-profile",
        categories: ["facebook"],
        notes: [
            "Rows carry: profile_id, page_id, username, url, name, type, " +
            "category, intro, details, followers, following, talking_about, " +
            "checkins, address, phone, email, websites, price_range, " +
            "recommend_percent, review_count, location, profile_photo, " +
            "cover_photo, is_verified, created, is_running_ads, owner.",
            "Cost in credits ($0.001 each): 2.5 a profile, 5.5 when a " +
            "second source answers.",
        ],
    },
    endpoint: "/facebook/profile",
    request: { method: "POST", path: "/tools/facebook-profile" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 2500 } }),
    },
});
