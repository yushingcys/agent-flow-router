// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin App V3: Get the statistical data of the Post according to the video ID (like count, download count, play count, share count)",
        summary:
            "Get the statistical data of the Post according to the video ID (like count, download count, play count, share count)",
        description:
            "### Purpose:\n- Get the statistical data of the Post according to the video ID, support multiple video ids, up to 50 videos at a time.\n- Most of the Douyin interfaces no longer return the number of plays of the Post, and can only be obtained through this interface.\n- Price: 0.025$ each time.\n- List of statistics that can be obtained:\n    - Like count (digg_count)\n    - Download count (download_count)\n    - Play count (play_count)\n    - Share count (share_count)\n### Parameters:\n- aweme_ids: Video id, supports multiple video ids, separated by commas, no more than 50, single is also possible, no need for commas.\n### Return:\n- Post statistics data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/fetch_multi_video_statistics_api_v1_douyin_app_v3_fetch_multi_video_statistics_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/app/v3/fetch_multi_video_statistics",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.025 },
        },
    },
});
