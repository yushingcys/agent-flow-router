// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin App V3: Get the highest quality play URL of the video",
        summary: "Get the highest quality play URL of the video",
        description:
            '### Purpose:\n- Price: 0.005$ each time.\n- Get the highest quality (original upload quality) play URL of the video\n- This interface will return the highest quality play URL, the original upload quality refers to the quality of the video when the user uploads it, usually the highest quality video has an uncompressed bitrate and the file header contains metadata.\n- The highest quality video link cannot be obtained directly from the Douyin APP or web version, and must be obtained through this interface.\n- This interface is very suitable for obtaining high-definition, watermark-free video links, suitable for scenarios that require high-quality videos, such as video editing, archiving, training models, etc.\n- Generally, it can be played online, if not, you can try to download it using IDM or a browser and then play it.\n### Parameters:\n- aweme_id: Video id, prefer to use aweme_id, if not available, use share_url.\n- share_url: Optional, share link, if the video id is provided, this parameter can be omitted.\n- region: Optional, ISO country code (e.g. "CN" / "US" / "HK") used as the request exit region.\n    - Douyin returns CDN URLs based on the request IP. Pass `region="CN"` for users\n      located in mainland China to get China-region CDN URLs, which are significantly\n      faster than overseas CDNs.\n    - If omitted, the request uses the service\'s own exit IP (typically overseas).\n### Return:\n- video_id: Video id\n- original_video_url: Highest quality (original upload quality) pla...',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/fetch_video_high_quality_play_url_api_v1_douyin_app_v3_fetch_video_high_quality_play_url_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/app/v3/fetch_video_high_quality_play_url",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.005 },
        },
    },
});
