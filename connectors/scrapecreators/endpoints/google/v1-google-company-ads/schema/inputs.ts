// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/google/company/ads inputs. */
export const zQuery = z.object({
    domain: z.string().describe("The domain of the company").optional(),
    advertiser_id: z.string().describe("The advertiser id of the company")
        .optional(),
    topic: z.enum(["all", "political"]).describe(
        "The topic to search for. If you search for 'political', you will also need to pass a 'region', like 'US' or 'AU'",
    ).optional(),
    region: z.string().describe(
        "The region to search for. Defaults to anywhere",
    ).optional(),
    start_date: z.string().describe(
        "Start date to search for. Format: YYYY-MM-DD",
    ).optional(),
    end_date: z.string().describe("End date to search for. Format: YYYY-MM-DD")
        .optional(),
    platform: z.enum([
        "google_maps",
        "google_play",
        "google_search",
        "google_shopping",
        "youtube",
    ]).describe("Platform to search for.").optional(),
    format: z.enum(["text", "image", "video"]).describe(
        "Ad format to search for.",
    ).optional(),
    get_ad_details: z.string().describe(
        "Set to true to get the ad details. Will cost 25 credits.",
    ).optional(),
    cursor: z.string().describe(
        "Leave empty for the first request. For the next page, use the cursor from your previous response and keep the same filters.",
    ).optional(),
});
