// Mirrors https://api.crawl4ai.com/tools/youtube-video, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 47.",
    ).optional(),
    video: z.string().min(1).describe(
        "`video` is the watch URL, a youtu.be link or the 11-character id.",
    ),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "YouTube Video",
        summary:
            "Read one YouTube video: title, views, likes, length and full " +
            "description.",
        description:
            "One YouTube video's facts from its page: video id, title, " +
            "channel and channel id, length, views, likes, comment count, " +
            "publish date, category, keywords and the full description. " +
            "`video` is the watch URL, a youtu.be link or the 11-character " +
            "id. Most runs take about 1 second. A video that does not exist " +
            "or was removed is a free 404 not_found with YouTube's reason; " +
            "a private one gives no row. An age-restricted or members-only " +
            "video still gives its row. When YouTube asks our address to " +
            "sign in, the page goes through a browser and the run takes 10 " +
            "to 45 seconds.",
        docsUrl: "https://crawl4ai.com/tools/youtube-video",
        categories: ["youtube"],
        notes: [
            "Rows carry: video_id, title, channel, channel_id, length_s, " +
            "views, likes, comment_count, published, category, keywords, " +
            "description, url.",
            "Cost in credits ($0.001 each): 1 credit for most runs; 1.5 " +
            "credits when the first address says the video does not exist " +
            "and a second one shows it; 0.55 to 3.5 credits when YouTube " +
            "refuses both addresses and the page comes another way: 0.5 for " +
            "the run and the price of that page (0.05 from our archive, 0.1 " +
            "plain, 0.8 with a browser, 3 for a hard page).",
        ],
    },
    endpoint: "/youtube/video",
    request: { method: "POST", path: "/tools/youtube-video" },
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
