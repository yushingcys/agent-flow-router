import { z } from "zod";
import {
    createdFields,
    pageFields,
    updatedFields,
    zCommaList,
} from "../../../schema/common.ts";

const zText = z.string().min(1);

/** GET /api/v2/products query. */
export const zSearchProductsQuery = z.object({
    "filter[query]": zText.describe("Full-text search.").optional(),
    "filter[product_name_cont]": zText.describe("Part of the product name.")
        .optional(),
    "filter[product_name_eq]": zText.describe("Exact product name.").optional(),
    "filter[slug][]": z.array(zText).describe("Exact product slugs.")
        .optional(),
    "filter[product_id][]": z.array(zText).describe("Product UUIDs.")
        .optional(),
    "filter[public_detail_url_cont][]": z.array(zText).describe(
        "Part of the vendor website URL, e.g. slack.com.",
    ).optional(),
    "filter[public_detail_url][]": z.array(zText).describe(
        "Exact vendor website URL, case-sensitive.",
    ).optional(),
    "filter[vendor_name]": zText.describe("Vendor name.").optional(),
    "filter[category_id][]": z.array(zText).describe(
        "Category UUIDs, from /categories.",
    ).optional(),
    "filter[star_rating][]": z.array(zText).describe("Star ratings.")
        .optional(),
    "filter[review_count_gteq]": zText.describe("Minimum number of reviews.")
        .optional(),
    ...createdFields,
    ...updatedFields,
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
    ...pageFields,
}).strict();
