import { z } from "zod";

/** GET /v1/youtube/search query parameters. */
export const zQuery = z.object({
    query: z.string().min(1).describe("Search query string."),
    uploadDate: z.enum(["all", "hour", "today", "week", "month", "year"])
        .describe("Filter by upload date (videos and movies only).").optional(),
    type: z.enum(["all", "video", "channel", "playlist", "movie"]).describe(
        "Filter by content type.",
    ).optional(),
    duration: z.enum(["all", "short", "medium", "long"]).describe(
        "Filter by duration: short (<4min), medium (4-20min), long (>20min).",
    ).optional(),
    sortBy: z.enum(["relevance", "rating", "date", "views"]).describe(
        "Sort order of search results.",
    ).optional(),
    features: z.array(
        z.enum([
            "hd",
            "subtitles",
            "creative-commons",
            "3d",
            "live",
            "4k",
            "360",
            "location",
            "hdr",
            "vr180",
        ]),
    ).describe("Feature filters (videos and movies only).").optional(),
    limit: z.number().min(1).max(5000).describe(
        "Maximum number of results to return (auto-paginates when provided).",
    ).optional(),
    nextPageToken: z.string().describe(
        "Pagination token for fetching the next page of results.",
    ).optional(),
});
