// Mirrors https://api.crawl4ai.com/tools/tiktok-profile, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
    username: z.string().min(1).describe(
        "`username` is the handle with or without @, or the profile URL.",
    ),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "TikTok Profile",
        summary:
            "Read one TikTok account: followers, likes, video count and bio.",
        description:
            "One TikTok account's public facts from its profile page: " +
            "username, display name, bio, exact follower, following, like " +
            "and video counts, verified badge, private flag, bio link, " +
            "avatar, profile URL, user id, secUid and the time the account " +
            "was created. `username` is the handle with or without @, or " +
            "the profile URL. An unknown handle gives 0 rows with the " +
            "reason in the warnings; a private account gives its row with " +
            "the counts the page shows (null when the page omits one). The " +
            "page carries no videos.",
        docsUrl: "https://crawl4ai.com/tools/tiktok-profile",
        categories: ["tiktok"],
        notes: [
            "Rows carry: username, nickname, bio, followers, following, " +
            "likes, videos, verified, is_private, bio_link, avatar, url, " +
            "user_id, sec_uid, created_at.",
            "In beta at Crawl4AI: columns can still change.",
        ],
    },
    endpoint: "/tiktok/profile",
    request: { method: "POST", path: "/tools/tiktok-profile" },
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
