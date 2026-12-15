// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/youtube/playlist inputs. */
export const zQuery = z.object({
    playlist_id: z.string().describe(
        "The ID of the YouTube playlist. In the YouTube URL it will be the 'list' parameter.",
    ),
    continuationToken: z.string().describe(
        "Token from the previous response to get the next page. Omit for the first page. Stop when the returned continuationToken is null.",
    ).optional(),
});
