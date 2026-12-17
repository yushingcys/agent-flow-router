// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/youtube/channel/search inputs. */
export const zQuery = z.object({
    handle: z.string().describe("YouTube channel handle, with or without @."),
    query: z.string().describe("Keywords to search within this channel."),
    continuationToken: z.string().describe(
        "Token from the previous response. Keep the same handle and query; stop when the token is null.",
    ).optional(),
});
