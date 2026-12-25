import { z } from "zod";
import { zCommaList } from "../../../schema/common.ts";

/** GET /api/v2/products/{product_id} query. The seller-only `include_meta`,
 *  `include_unclaimed` and `badge` are not carried. */
export const zGetProductQuery = z.object({
    "fields[products]": zCommaList("Only these product fields.", [
        "name",
        "slug",
        "domain",
        "type",
        "detail_description",
        "star_rating",
        "review_count",
        "pricing_tiers",
        "g2_url",
        "public_detail_url",
        "write_review_url",
        "image_url",
        "logo_url",
        "grid_logo_url",
        "is_validated",
        "hosted_deployment",
        "on_premise_deployment",
        "licensing_model",
        "support_options",
        "training_options",
        "certifications_attestations",
        "open_api_offered",
        "target_company_sizes",
        "target_number_users",
        "target_industry_ids",
        "supported_countries",
    ]).optional(),
    include: zCommaList("Related records to add.", [
        "categories",
        "discussions",
        "screenshots",
        "vendor",
    ]).optional(),
}).strict();
