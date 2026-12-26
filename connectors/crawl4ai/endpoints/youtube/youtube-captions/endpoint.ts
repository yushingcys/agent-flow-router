// Mirrors https://api.crawl4ai.com/tools/youtube-captions, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    fallback: z.boolean().describe(
        "true (default): when the video has no captions in `language`, " +
            "the row carries the video's own language and " +
            "`is_fallback_language` is true. false: only `language`, else " +
            "no row.",
    ).optional(),
    language: z.string().describe(
        "`language` a code such as en, es or pt-BR (default en), or " +
            "`any` for the default captions.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
    video: z.string().min(1).describe(
        "`video` is a watch URL, a youtu.be or shorts link, or the " +
            "11-character id",
    ),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "YouTube Transcript",
        summary: "Get the transcript of a YouTube video from its captions.",
        description:
            "One YouTube video's captions (its transcript) as one row: the " +
            "whole text, the timed lines, the language returned, whether it " +
            "is auto-generated, every caption language the video has, and " +
            "its channel, length, views and description. `video` is a watch " +
            "URL, a youtu.be or shorts link, or the 11-character id; " +
            "`language` a code such as en, es or pt-BR (default en), or " +
            "`any` for the default captions. No captions in that language: " +
            "the row carries the video's own language, " +
            "`is_fallback_language` is true and a warning says so; " +
            "`fallback` false gives no row. 1 to 3 s; slower when YouTube " +
            "refuses.",
        docsUrl: "https://crawl4ai.com/tools/youtube-captions",
        categories: ["youtube"],
        notes: [
            "Rows carry: video_id, title, channel, channel_id, length_s, " +
            "views, description, language, language_requested, " +
            "is_fallback_language, is_auto_generated, available_languages, " +
            "text, segments, url.",
            "When the site's own page fails, a second source may answer at " +
            "3 credits a record.",
        ],
    },
    endpoint: "/youtube/captions",
    request: { method: "POST", path: "/tools/youtube-captions" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 1850 } }),
    },
});
