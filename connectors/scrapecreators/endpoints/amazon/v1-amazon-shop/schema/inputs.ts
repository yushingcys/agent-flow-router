// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/amazon/shop inputs. */
export const zQuery = z.object({
    url: z.string().describe("URL to Amazon Shop page"),
    pageToken: z.string().describe(
        "Opaque page token returned by a previous response for the same shop URL. Pass it back unchanged and do not infer the response type from its prefix. A page can contain lists, videos, or both.",
    ).optional(),
});
