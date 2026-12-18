// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Web: Get user homepage video data",
        summary: "Get user homepage video data",
        description:
            "### Purpose:\n- Get user post video data\n### Parameters:\n- uid: User UID\n- pn: Page number, 1~100\n- ps: Page size, 1~50\n- order: Order method\n    - pubdate Latest release\n    - click Most played\n    - stow Most collection\n### Pagination limit:\n- This endpoint returns at most the first 5000 works of a user (`pn` max 100, `ps` max 50).\n- `data.page.count` may be greater than 5000; anything past that is not returned here.\n- **To get a user's complete works (more than 5000), use `/fetch_user_post_videos_v2` instead** — it has no pagination cap and pages all the way back to the earliest upload, at the cost of leaner fields and a fixed newest-first ordering.\n### Return:\n- User posted video data",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Web-API/fetch_user_post_videos_api_v1_bilibili_web_fetch_user_post_videos_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/web/fetch_user_post_videos",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
