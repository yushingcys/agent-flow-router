// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators TikTok: Product Reviews",
        summary:
            "Fetches customer reviews for a TikTok Shop product by URL or product_id.",
        description:
            "Fetches customer reviews for a TikTok Shop product by URL or product_id. Returns `product_reviews`, an array of review objects each with `rating`, `display_text`, `review_timestamp_fmt`, `review_user` (name, avatar), and `sku_specification` (variant purchased); also returns `total_reviews` count and `rating_distribution`. Paginate with `page`.",
        docsUrl:
            "https://docs.scrapecreators.com/v1/tiktok/shop/product/reviews",
        categories: ["tiktok", "tiktok-shop"],
    },
    request: { method: "GET", path: "/v1/tiktok/shop/product/reviews" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
