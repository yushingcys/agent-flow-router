// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Search Toutiao Creator",
        summary: "Search Toutiao Creator",
        description:
            '### Purpose:\n- Search Toutiao image-text creators in the image-text marketplace by keyword, with full filtering\n- Price: 0.002$ / time\n### Parameters:\n- keyword: Search keyword: nickname, Toutiao ID or content word\n- page: Page number, default 1\n- sort_field: Sort field, default `score` (comprehensive sort)\n- sort_type: Sort type, 1=asc, 2=desc, default 2\n- Cooperation: task_category, marketing_target, first_industry_id\n- Match: tag (category), persona_tags, gender, fans_min/fans_max\n- Cost-performance: expected_play_min/max, cpm_min/max,\n  cpe_min/max, interact_rate_min/max, play_over_rate_min/max, burst_text_rate_min/max\n- Price: price_type is fixed to `11` for Toutiao image-text pricing; price_min/price_max define\n  the price range and require price_type when either bound is supplied\n- Featured: author_list_id\n- Profile filters `extra_filter`: for audience/fans profile, region, connected-users, etc.\n  Pass a JSON-array string; each element is `{"field_name":"...","field_value":"..."}` (optional `rel_id`),\n  Common fields:\n    - Audience gender: `watcher_gender_female_rate_v2__ge` (female-ratio threshold 0.5/0.6/0.7/0.8),\n      male uses `watcher_gender_male_rate_v2__ge`\n    - Audience age: `watcher_age_most_new` (dominant audience age, encoded array, e.g. `[22]`=24-30)\n  Example: `extra_filter=[{"field_name":"watcher_gender_female_rate_v2__ge","field_value":"0.5"}]`\n- Note: valid IDs for tag/persona_tags come from `get_author_market_fields`; dynamic profile\n  fields and...',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/search_toutiao_creator_api_v1_douyin_xingtu_v2_search_toutiao_creator_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/search_toutiao_creator",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
