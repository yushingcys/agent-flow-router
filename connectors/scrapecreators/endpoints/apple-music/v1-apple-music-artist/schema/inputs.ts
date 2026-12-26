// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/apple-music/artist inputs. */
export const zQuery = z.object({
    id: z.string().describe(
        "Apple Music artist id. If you'd prefer to use the URL instead, you can use the url parameter instead.",
    ).optional(),
    url: z.string().describe(
        "Apple Music artist URL. If you'd prefer to use the id instead, you can use the id parameter instead.",
    ).optional(),
});
