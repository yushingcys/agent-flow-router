// Mirrors https://api.crawl4ai.com/tools/x-user-tweets, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { cursorAlone } from "../../../schema/paging.ts";

export const zBody = z.object({
    cursor: z.string().describe(
        "The next_cursor of the page before; send it alone to get the " +
            "next page",
    ).optional(),
    limit: z.number().int().min(1).max(100).describe(
        "`limit` up to 100. Default 20.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
    username: z.string().min(1).describe(
        "`username` is the handle, the profile URL or X's numeric user id.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "X User Posts",
        summary: "Read the latest posts of one X (Twitter) account.",
        description:
            "The latest posts of one X (Twitter) account, one row per post: " +
            "id, link, text, counts, time, whether it is a repost, a reply " +
            "or a quote, and the author. Reads what X shows a logged-out " +
            "visitor: the account's own posts and thread parts, never its " +
            "replies to others; for some accounts only the 5 newest and top " +
            "posts, with no next page.",
        docsUrl: "https://crawl4ai.com/tools/x-user-tweets",
        categories: ["twitter"],
        notes: [
            "Rows carry: id, url, text, likes, retweets, replies, quotes, " +
            "created, is_retweet, author, is_reply, in_reply_to_id, " +
            "in_reply_to_user, conversation_id, is_quote.",
            "Give `username`, or `cursor` alone for the next page (the " +
            "answer's `next_cursor`).",
            "Cost in credits ($0.001 each): 2 to 4.5 credits; 0.5 for every " +
            "page of about 20 posts; 0.5 less when you give the account id.",
        ],
    },
    endpoint: "/x/user-tweets",
    request: { method: "POST", path: "/tools/x-user-tweets" },
    input: {
        schema: {
            body: zBody.extend({
                limit: zBody.shape.limit.unwrap().default(20),
            }),
        },
        toRequest: cursorAlone,
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: ({ data }) => ({
            counts: {
                CREDIT: Math.round(
                    1000 * (2 + 0.5 * Math.ceil(data.input.body.limit / 20)),
                ),
            },
        }),
    },
});
