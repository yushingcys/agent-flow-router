// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get post oEmbed info",
        summary: "Get post oEmbed info",
        description:
            "### Purpose:\n- Get Instagram post oEmbed embed info\n- Returns HTML code for embedding and post metadata\n- Suitable for embedding Instagram posts on third-party websites\n### Parameters:\n- url: Full Instagram post URL (e.g., `https://www.instagram.com/p/xxx/` or `https://www.instagram.com/reel/xxx/`)\n- hidecaption: Whether to hide caption (default false)\n- maxwidth: Max embed width in pixels (default 540)\n### Return:\n- `data.version`: oEmbed version\n- `data.title`: Post title\n- `data.author_name`: Author name\n- `data.author_url`: Author profile URL\n- `data.author_id`: Author ID\n- `data.media_id`: Media ID\n- `data.provider_name`: Provider name (Instagram)\n- `data.provider_url`: Provider URL\n- `data.type`: Type (rich)\n- `data.width`: Width\n- `data.html`: HTML embed code\n- `data.thumbnail_url`: Thumbnail URL\n- `data.thumbnail_width`: Thumbnail width\n- `data.thumbnail_height`: Thumbnail height",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_post_oembed_api_v1_instagram_v3_get_post_oembed_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v3/get_post_oembed" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
