// Mirrors https://api.crawl4ai.com/tools/youtube-channel, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    channel: z.string().min(1).describe(
        "`channel` is a channel URL (/@handle, /channel/UC…, /c/name, " +
            "/user/name), a @handle or a UC… id.",
    ),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "YouTube Channel",
        summary: "Read one YouTube channel: subscribers, views, video count, " +
            "links and description.",
        description:
            "One YouTube channel as one row, from its about page: channel " +
            "id, handle, title, description, subscribers (YouTube's rounded " +
            "count as a number, and its shown text), video and view counts, " +
            "joined date, country, links with their real targets, avatar, " +
            "banner and the verified badge. `channel` is a channel URL " +
            "(/@handle, /channel/UC…, /c/name, /user/name), a @handle or a " +
            "UC… id. One plain request, about 1 second. An unknown channel " +
            "gives no row.",
        docsUrl: "https://crawl4ai.com/tools/youtube-channel",
        categories: ["youtube"],
        notes: [
            "Rows carry: channel_id, handle, title, description, " +
            "subscribers, subscribers_text, videos, views, joined, country, " +
            "links, avatar, banner, verified, url.",
            "Cost in credits ($0.001 each): 1 credit a run.",
        ],
    },
    endpoint: "/youtube/channel",
    request: { method: "POST", path: "/tools/youtube-channel" },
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
