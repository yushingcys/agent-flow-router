// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators TikTok: Shop Search",
        summary: "Searches TikTok Shop for products matching a keyword query.",
        description:
            "Searches TikTok Shop for products matching a keyword query. Returns an array of product objects each with `title`, `cover` image, `url` (product page link), `price`, `sold_count`, `review_count`, `rating`, and `shop_name`. Paginate with `page`; filter by region. Scrape TikTok Shop Products from a search!",
        docsUrl: "https://docs.scrapecreators.com/v1/tiktok/shop/search",
        categories: ["tiktok", "tiktok-shop"],
    },
    request: { method: "GET", path: "/v1/tiktok/shop/search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
