// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/youtube/search inputs. */
export const zQuery = z.object({
    query: z.string().describe(
        'Search query. For stricter title matching, use YouTube\'s intitle: operator, for example intitle:"Foursquare Swarm". Quoted queries by themselves may still be broadened by YouTube when no fresh exact matches are available.',
    ),
    uploadDate: z.enum(["today", "this_week", "this_month", "this_year"])
        .describe("Upload date").optional(),
    sortBy: z.enum(["relevance", "popular"]).describe("Sort by").optional(),
    type: z.enum(["videos", "shorts", "channels", "playlists"]).describe(
        "Type of content to search for",
    ).optional(),
    duration: z.enum(["under_3_min", "between_3_and_20_min", "over_20_min"])
        .describe("Duration of the video. Only applies to videos (not shorts).")
        .optional(),
    region: z.string().describe(
        "2 letter country code of the country to put the proxy in.",
    ).optional(),
    includeExtras: z.string().describe(
        "This will get you the like + comment count and the description. To get the full details of the video, use the /v1/youtube/video endpoint. *This will slow down the response slightly.*",
    ).optional(),
    continuationToken: z.string().describe(
        "Continuation token to get more videos. Get 'continuationToken' from previous response.",
    ).optional(),
});
