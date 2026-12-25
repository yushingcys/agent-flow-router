// Mirrors https://api.crawl4ai.com/tools/x-search, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { cursorAlone } from "../../../schema/paging.ts";

export const zBody = z.object({
    cursor: z.string().describe(
        "The next_cursor of the page before, valid 24 hours.",
    ).optional(),
    limit: z.number().int().min(1).describe(
        "The most posts a page: up to 100 for from:<account>, 32 for " +
            "words. Default 20.",
    ).optional(),
    mode: z.enum(["latest"]).describe(
        "Only `latest`: X refuses `top` to visitors. Default latest.",
    ).optional(),
    query: z.string().min(1).describe(
        "`query` is X search text (rust lang, #ai lang:en, from:nasa)",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "X Post Search",
        summary:
            "Search X (Twitter) posts, or read one account with from:<account>.",
        description:
            "The posts X (Twitter) returns for a search, one row per post: " +
            "id, link, text, time, author, counts, views, language, media " +
            "and whether it is a reply, quote or repost. `query` is X " +
            "search text: `from:nasa` reads one account's posts, other " +
            "words read X's Latest search, newest first. `cursor` takes the " +
            "answer's `next_cursor` for the next, older page.",
        docsUrl: "https://crawl4ai.com/tools/x-search",
        categories: ["twitter"],
        notes: [
            "Rows carry: id, url, text, created, author, author_name, " +
            "likes, reposts, replies, quotes, views, language, media, " +
            "is_reply, is_quote, is_repost.",
            "Give `query`, or `cursor` alone for the next page (the " +
            "answer's `next_cursor`).",
        ],
    },
    endpoint: "/x/search",
    request: { method: "POST", path: "/tools/x-search" },
    input: { schema: { body: zBody }, toRequest: cursorAlone },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 720 } }),
    },
});
