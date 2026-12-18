// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub WeChat Search V2: 搜视频号视频（时长/排序/时间筛选）/WeChat Channels Video Search",
        summary:
            "搜视频号视频（时长/排序/时间筛选）/WeChat Channels Video Search",
        description:
            '### Purpose:\n- Search WeChat Channels videos specifically (`video` vertical), with the result page\'s "duration" filter, "relevance/newest/most-liked" sort, and "time" dropdown.\n- Equivalent to universal search `/fetch_search` (`business_type=video`) plus filters; all filters are verified to work.\n- Price: $0.01 per request\n- ⏱️ Due to WeChat server latency, this endpoint responds slowly; please set your client request timeout to 30 seconds — a timeout that is too small may result in being billed without receiving the response.\n- ⚠️ Large-integer ID precision: IDs such as `docID` / `feedNonceId` in the response are 64-bit big integers beyond JavaScript\'s safe-integer range (2^53-1). Always receive / pass such IDs as **strings** (parse JSON with json-bigint or read them as text), never through JS `Number`. Swagger UI rounds the trailing digits of huge integers in its docs view — this is expected and does not affect the actual data returned by the API.\n### Parameters:\n- keyword: Search keyword (1-100 chars after trimming). E.g. `美食`\n- duration: Optional, default `all`. Duration tier (Channels video only) — `all`/0 / `short`/1 (<5min) / `medium`/2 (5-10min) / `long`/3 (20min+); string key or integer, invalid values rejected (400).\n- sort: Optional, default `default`. Sort — `default`/0 (relevance) / `latest`/1 (newest) / `hot`/2 (most liked); string key or integer, invalid values rejected (400).\n- publish_time: Optional, default `all`. Publish time — `all`/0 / `day`/1 / `week`...',
        docsUrl:
            "https://api.tikhub.io/#/WeChat-Search-V2-API/fetch_search_videos_api_v1_wechat_search_v2_fetch_search_videos_post",
        categories: ["wechat"],
    },
    request: {
        method: "POST",
        path: "/api/v1/wechat_search/v2/fetch_search_videos",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
