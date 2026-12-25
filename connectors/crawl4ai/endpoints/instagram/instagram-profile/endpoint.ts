// Mirrors https://api.crawl4ai.com/tools/instagram-profile, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    full_profile: z.boolean().describe(
        "true also reads the profile page, for the columns the fast " +
            "read leaves out; slower. Default false.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
    username: z.string().min(1).describe(
        "`username` is the account (@name or an instagram.com URL).",
    ),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Instagram Profile",
        summary:
            "Read one public Instagram account: bio, followers, following, " +
            "posts and link.",
        description:
            "One public Instagram account as one row: username, full name, " +
            "biography, followers, following, posts, verified and private " +
            "flags, external link, picture, address and user id. An account " +
            "Instagram shows without its details gives name, counts and " +
            "picture, marked partial. A missing account gives no row.",
        docsUrl: "https://crawl4ai.com/tools/instagram-profile",
        categories: ["instagram"],
        notes: [
            "Rows carry: username, full_name, biography, followers, " +
            "following, posts, is_verified, is_private, category, " +
            "external_url, bio_links, profile_pic_url, profile_url, " +
            "user_id.",
            "When the site's own page fails, a second source may answer at " +
            "3 credits a record.",
        ],
    },
    endpoint: "/instagram/profile",
    request: { method: "POST", path: "/tools/instagram-profile" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 2000 } }),
    },
});
