// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Bilibili Huahuo: Search Huahuo creators or content",
        summary: "Search Huahuo creators or content",
        description:
            '### Purpose:\n- Search creators by nickname, UID, or content keyword in the Huahuo marketplace.\n- Combine profile, audience, pricing, performance, DMP, industry,\n  cooperation-experience, and commerce filters.\n- `nickname_or_mids` and `main_search` correspond to creator search and\n  content search respectively; normally choose one per request.\n\n### Parameters:\n\n#### Basic search parameters:\n- `nickname_or_mids`: Creator nickname or UID query; separate multiple terms with commas.\n- `main_search`: Content-keyword query with matched videos included in the result.\n  Normally use either this field or `nickname_or_mids`.\n- `mids`: Exact UID list; `upper_mid`: One exact UID; `folder_id`: Saved-creator folder ID.\n- `marketing_target`: `1`=brand awareness, `2`=consideration, `3`=conversion.\n- `panel_type`: `0`=general, `1`=gaming, `2`=beauty, `3`=digital,\n  `4`=automotive, `5`=performance, `6`=food, `8`=internet services.\n- `order_by`: Sort field; `sort`: `desc` or `asc`; `page`: One-based page number\n  with 20 results per page; `request_id`: Optional search-session ID that can\n  be reused across pages with the same filters.\n\n#### Creator profile and affiliation parameters:\n- `gender`: Value from `square_static_info.gender_info`.\n- `min_fans_num` / `max_fans_num`: Inclusive follower-count range.\n- `region_id` / `second_region_id`: Primary and secondary residence-region IDs\n  from `region_drop`. The Beijing, Shanghai, Fujian, Xiamen, and\n  Fuzhou selection is `{"region_id":[4,5,23],"...',
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/search_upper_api_v1_bilibili_huahuo_search_upper_post",
        categories: ["bilibili"],
    },
    request: { method: "POST", path: "/api/v1/bilibili/huahuo/search_upper" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
