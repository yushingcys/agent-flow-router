import { z } from "zod";
import { pageFields, zCommaList } from "../../../schema/common.ts";

/** GET /api/v2/products/{product_id}/competitors query. `per`, a deprecated
 *  alias of page[size], is not carried. */
export const zCompetitorsQuery = z.object({
    "filter[category_uuid_eq]": z.string().min(1).describe(
        "Only competitors in this category UUID.",
    ).optional(),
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
    ]).optional(),
    include: z.literal("categories").describe("Add each product's categories.")
        .optional(),
    ...pageFields,
}).strict();
