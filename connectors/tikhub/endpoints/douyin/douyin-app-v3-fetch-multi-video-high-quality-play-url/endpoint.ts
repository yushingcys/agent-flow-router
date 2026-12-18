// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin App V3: Batch get the highest quality play URL of videos",
        summary: "Batch get the highest quality play URL of videos",
        description:
            '### Purpose:\n- This interface is currently on sale for $0.25, and will return to the original price of $0.5 after the event ends. If there are less than 50 videos, they will be charged as 50 videos.\n- Batch get the highest quality (original upload quality) play URL of videos\n- This interface will return the highest quality play URL, the original upload quality refers to the quality of the video when the user uploads it, usually the highest quality video has an uncompressed bitrate and the file header contains metadata.\n- The highest quality video link cannot be obtained directly from the Douyin APP or web version, and must be obtained through this interface.\n- This interface is very suitable for batch obtaining high-definition, watermark-free video links, suitable for scenarios that require high-quality videos, such as video editing, archiving, training models, etc.\n- Use concurrent requests to improve batch acquisition efficiency.\n- Support up to 50 video IDs.\n### Parameters:\n- aweme_ids: Video id list, separated by commas, for example: "123,456,789", up to 50.\n### Return:\n- total: Total count\n- success_count: Success count\n- failed_count: Failed count\n- videos: Video list, each video contains the following fields:\n    - video_id: Video id\n    - original_video_url: Highest quality (original upload quality) play URL\n    - file_size: File size (bytes)\n    - file_size_in_mb: File size (MB)\n    - content_type: Content type\n    - success: Whether successful\n    - error: Error ...',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/fetch_multi_video_high_quality_play_url_api_v1_douyin_app_v3_fetch_multi_video_high_quality_play_url_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/app/v3/fetch_multi_video_high_quality_play_url",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.25 },
        },
    },
});
