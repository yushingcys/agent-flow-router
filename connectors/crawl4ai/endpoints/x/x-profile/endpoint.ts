// Mirrors https://api.crawl4ai.com/tools/x-profile, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
    username: z.string().min(1).describe(
        "`username` is the handle (nasa or @nasa) or the profile URL.",
    ),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "X Profile",
        summary:
            "Read one X (Twitter) account: bio, followers, post count and " +
            "join date.",
        description:
            "One X (Twitter) account as one row: username, name, bio, " +
            "followers, following, post count, join date, location, " +
            "website, verified badge, profile image and user id. `username` " +
            "is the handle or the profile URL. Reads X as a logged-out " +
            "visitor; when X gives nothing, a slower second source answers.",
        docsUrl: "https://crawl4ai.com/tools/x-profile",
        categories: ["twitter"],
        notes: [
            "Rows carry: username, name, bio, followers, following, tweets, " +
            "created, location, website, verified, image, user_id, " +
            "media_count, private, banner, pinned_posts.",
        ],
    },
    endpoint: "/x/profile",
    request: { method: "POST", path: "/tools/x-profile" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 1400 } }),
    },
});
