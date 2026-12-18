// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub WeChat Channels V2: Generate WeChat Channels Video Share URL",
        summary: "Generate WeChat Channels Video Share URL",
        description:
            "### Purpose:\n- Given a video `object_id`, return a shareable `weixin.qq.com/sph/…` short link (the inverse of the `share_url` input of `fetch_video_detail`).\n- Price: $0.01 per request\n- ⏱️ Due to WeChat server latency, this endpoint responds slowly; please set your client request timeout to 30 seconds — a timeout that is too small may result in being billed without receiving the response.\n### Parameters:\n- object_id: Video objectId (numeric), e.g. `14941130915890399732`. From the video `id` of `fetch_user_videos` / `fetch_video_detail`.\n- raw: Optional, default True. True=raw response; False=simplified parsed structure.\n### Return:\n- Video share short link\n\n### Response structure & JSON Path:\n#### `raw=false` (simplified):\n- Input echo: `$.data.object_id`\n- Generated share link (feed directly into `share_url` of `fetch_video_detail`): `$.data.share_url`\n#### `raw=true` (raw):\n- Status code: `$.data.baseResponse.ret`\n- Share link: `$.data.feedH5Url`\n- List form (per item when batched): `$.data.urlList[N].feedH5Url` / `$.data.urlList[N].objectId`\n- Mapping: `share_url` of raw=false comes from `feedH5Url` (or `urlList[0].feedH5Url`) of raw=true; `object_id` is the input echo.",
        docsUrl:
            "https://api.tikhub.io/#/WeChat-Channels-V2-API/fetch_video_share_url_api_v1_wechat_channels_v2_fetch_video_share_url_post",
        categories: ["wechat"],
    },
    request: {
        method: "POST",
        path: "/api/v1/wechat_channels/v2/fetch_video_share_url",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
