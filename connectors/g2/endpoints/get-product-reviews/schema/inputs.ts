import { z } from "zod";
import {
    pageFields,
    updatedFields,
    zCommaList,
} from "../../../schema/common.ts";

const zText = z.string().min(1);

/** GET /api/v2/products/{product_id}/reviews query. `filter[removed]`, a
 *  deletion feed for sites that store reviews, is not carried. */
export const zProductReviewsQuery = z.object({
    "filter[nps_score][]": z.array(zText).describe("Star ratings, 1-5.")
        .optional(),
    "filter[nps][]": z.array(zText).describe("Raw NPS scores, 0-10.")
        .optional(),
    "filter[company_segment][]": z.array(z.enum(["179", "180", "181"]))
        .describe(
            "Reviewer company size: 179 small business (0-50 employees), " +
                "180 mid-market (51-1000), 181 enterprise (1001 or more).",
        ).optional(),
    "filter[industry][]": z.array(zText).describe("Reviewer industry ids.")
        .optional(),
    "filter[role][]": z.array(zText).describe("Reviewer role ids.").optional(),
    "filter[country][]": z.array(zText).describe("Reviewer country names.")
        .optional(),
    "filter[region][]": z.array(zText).describe("Reviewer regions.").optional(),
    "filter[category_ids][]": z.array(zText).describe("Category ids.")
        .optional(),
    "filter[comment_answer_values_exclude]": zText.describe(
        "Leave out reviews with this comment answer value.",
    ).optional(),
    ...updatedFields,
    "fields[reviews]": zCommaList("Only these review fields.", [
        "answers",
        "attribution",
        "comments_present",
        "country_name",
        "default_sort",
        "is_public",
        "official_response_present",
        "percent_complete",
        "product_name",
        "published_at",
        "regions",
        "review_incentive",
        "slug",
        "source",
        "star_rating",
        "submitted_at",
        "title",
        "url",
        "user_updated_at",
        "verified_current_user",
    ]).optional(),
    include: z.literal("user").describe("Add the reviewer record.").optional(),
    ...pageFields,
}).strict();
