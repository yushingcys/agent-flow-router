// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/truthsocial/post inputs. */
export const zQuery = z.object({
    url: z.string().describe("Truth Social post URL"),
    download_media: z.boolean().describe(
        "Set to true to download the attached video/images and get back permanent Supabase URLs. Costs 10 credits if media is found, 1 credit otherwise.",
    ).optional(),
});
