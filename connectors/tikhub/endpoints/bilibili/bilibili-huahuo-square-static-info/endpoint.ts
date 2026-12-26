// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Bilibili Huahuo: Get creator marketplace filter dictionaries",
        summary: "Get creator marketplace filter dictionaries",
        description:
            '### Purpose:\n- Retrieve the primary filter dictionaries used to build creator marketplace search forms.\n\n### Parameters:\n- None.\n\n### Returns:\n- `fans_age_tag`, `fans_gender_tag`, and `fans_region_tag`: Audience-profile options.\n- `gender_info`: Creator-gender options.\n- `av_active_tag`: Recent-publishing activity options.\n- Feature labels with child options and the three-level cooperation-industry\n  tree at `data.industry_tree`.\n- `data.price_info_options`: Cooperation-pricing dictionaries for\n  `search_upper.price_info`. `cooperation_type` includes each type\'s\n  `supported_fields`; `price_range` supplies ready-to-use `price_min` and\n  `price_max`; values from `price_right`, `include_content`, and\n  `creative_skill` go into the matching arrays. Each option\'s\n  `cooperation_types` lists the types for which it is valid.\n- For the general panel (`panel_type=0`), put the selected path\'s first-,\n  second-, and third-level IDs into `search_upper.huahuo_first_industry_ids`,\n  `huahuo_second_industry_ids`, and `huahuo_third_industry_ids`. Send\n  `spark_tag=["cooperate"]` for any experience or\n  `spark_tag=["coo_frequent"]` for extensive experience.\n- For non-general panels, use `cooperate_experience_industry` instead of\n  `industry_tree`.',
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/square_static_info_api_v1_bilibili_huahuo_square_static_info_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/square_static_info",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
