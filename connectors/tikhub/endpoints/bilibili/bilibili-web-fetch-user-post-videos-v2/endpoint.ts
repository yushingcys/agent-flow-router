// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Web: Get user homepage video data V2",
        summary: "Get user homepage video data V2",
        description:
            "### Purpose:\n- Get user post video data, optionally searching by keyword within that user's works.\n- See \"Differences from V1\" below for how this compares to `/fetch_user_post_videos`.\n### Parameters:\n- uid: User UID\n- pn: Page number, no cap; past the last page `data.archives` comes back empty\n- ps: Page size, 1~100\n- keyword: Keyword, empty returns all works of the user\n    - Single word only; do not include spaces.\n### Differences from V1:\n- **No pagination cap**: V1 reaches at most 5000 works; this endpoint pages all the way back to the user's earliest upload. Use this one when a user has more than 5000 works.\n- **Keyword works**: this endpoint supports searching within the user's works; V1 does not.\n- **Leaner fields**: returns `aid`/`bvid`/`title`/`pubdate`/`pic`/`duration`/`desc`/`stat.view` and similar; no comment count or category fields. Use V1 for those, or fill them in per `bvid` via `/fetch_one_video`.\n- Ordering is fixed to newest-first by publish time; no `order` parameter.\n### Return:\n- User posted video data; the list is in `data.archives`, the total in `data.page.total`",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Web-API/fetch_user_post_videos_v2_api_v1_bilibili_web_fetch_user_post_videos_v2_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/web/fetch_user_post_videos_v2",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
