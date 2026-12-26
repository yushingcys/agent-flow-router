// Mirrors https://api.crawl4ai.com/tools/youtube-channel-videos, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { cursorAlone } from "../../../schema/paging.ts";

export const zBody = z.object({
    channel: z.string().min(1).describe(
        "`channel` is a channel id (UC…), a handle (@name or name) or a " +
            "channel URL",
    ).optional(),
    cursor: z.string().describe(
        "The next_cursor of the page before; send it alone to get the " +
            "next page",
    ).optional(),
    limit: z.number().int().min(1).max(100).describe(
        "`limit` up to 100 in one call, and the answer's `next_cursor` " +
            "gets the next videos in the same order. Default 15.",
    ).optional(),
    sort: z.string().describe(
        "`sort` is latest (default), popular (most viewed first) or " +
            "oldest, the channel's own Videos tab sort",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "YouTube Channel Videos",
        summary: "List the videos of a YouTube channel, latest, popular or " +
            "oldest first.",
        description:
            "The videos of a YouTube channel, newest first or in the order " +
            "you pick: title, link, video id, when it was published, views, " +
            "length (seconds and YouTube's own 12:07 form) and the " +
            "thumbnail. `channel` is a channel id (UC…), a handle (@name or " +
            "name) or a channel URL; `sort` is latest (default), popular " +
            "(most viewed first) or oldest, the channel's own Videos tab " +
            "sort; `limit` up to 100 in one call, and the answer's " +
            "`next_cursor` gets the next videos in the same order. A run " +
            "takes about a second, from YouTube's own channel list.",
        docsUrl: "https://crawl4ai.com/tools/youtube-channel-videos",
        categories: ["youtube"],
        notes: [
            "Rows carry: title, url, video_id, published, views, " +
            "duration_s, duration_text, description, thumbnail.",
            "Give `channel`, or `cursor` alone for the next page (the " +
            "answer's `next_cursor`).",
            "Cost in credits ($0.001 each): 1 credit by channel id; 1.5 by " +
            "handle or URL; 0.5 more for every 30 videos past the first 30.",
        ],
    },
    endpoint: "/youtube/channel-videos",
    request: { method: "POST", path: "/tools/youtube-channel-videos" },
    input: {
        schema: {
            body: zBody.extend({
                limit: zBody.shape.limit.unwrap().default(15),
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
                    1000 * (1 + 0.5 * Math.ceil(data.input.body.limit / 30)),
                ),
            },
        }),
    },
});
