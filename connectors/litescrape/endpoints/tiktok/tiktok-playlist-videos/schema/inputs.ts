import { z } from "zod";

/** GET /tiktok/playlist-videos query (https://litescrape.com/docs/tiktok-playlist-videos, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTiktokPlaylistVideosQuery = z.object({
    url: z.string().regex(
        /^https:\/\/www\.tiktok\.com\/@[A-Za-z0-9_][A-Za-z0-9_.]{0,23}\/playlist\/(?:[A-Za-z0-9_.!~*'()-]|%[0-9a-fA-F]{2}){1,450}-[0-9]{19}$/,
    ).describe(
        "Use the full TikTok playlist link returned by TikTok Profile Playlists.",
    ),
}).strict();
