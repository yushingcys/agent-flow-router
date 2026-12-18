// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Creator: Get Showcase Product List",
        summary: "Get Showcase Product List",
        description:
            '### Purpose:\n- Retrieve the list of products currently displayed in a TikTok Shop creator\'s showcase.\n- Useful for product management, analytics, and monitoring promoted items.\n\n### Notes:\n- Only available for TikTok creator accounts with the showcase feature enabled.\n- Supports pagination via `count` and `offset`.\n\n### Parameters:\n- cookie: User Cookie string for authentication\n- count: Number of products per page (default 20)\n- offset: Pagination offset (default 0)\n- proxy: Optional HTTP proxy address\n    - Example: `http://username:password@host:port`\n\n### Return Structure:\n- `products` (List[Dict]): List of showcased products, including:\n  - `product_id`, `title`, `format_available_price`, `seller_info`, `cover`, `images`, `source`, `stock_status`, `review_status`, `affiliate_info`, `category_info`.\n\n### Example Request:\n```json\n{\n  "cookie": "your_cookie_string",\n  "count": 20,\n  "offset": 0\n}\n```\n\n### Example Response Snippet:\n```json\n{\n  "products": [\n    {\n      "product_id": "1730905148396180014",\n      "title": "Car Paint Care Spray",\n      "format_available_price": "$7.94",\n      "seller_info": {\n        "seller_id": "7496108716782225966",\n        "shop_name": "moon moon shop shop"\n      },\n      "cover": {\n        "url_list": [\n          "https://example.com/xxx.jpg"\n        ]\n      },\n      "images": [...],\n      "source": "Affiliate",\n      "stock_status": 1,\n      "review_status": 1,\n      "affiliate_info": {\n        "commission_with_currency": "$0.95",\n    ...',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Creator-API/get_showcase_product_list_api_v1_tiktok_creator_get_showcase_product_list_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/creator/get_showcase_product_list",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
