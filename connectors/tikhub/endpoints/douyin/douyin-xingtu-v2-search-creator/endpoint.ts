// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Search Creator",
        summary: "Search Creator",
        description:
            "### Purpose:\n- Search or filter Douyin short-video creators with keyword, cooperation, creator profile,\n  performance, price, content-theme, and audience-profile filters.\n- `keyword` may be empty for filter-only browsing.\n- Price: 0.002$ / time\n\n### Basic search parameters:\n- `keyword`: Optional search term; nickname text for `seach_type=2`, content text for\n  `seach_type=3`. Leave empty to use filters only.\n- `seach_type`: `2`=nickname (default), `3`=content.\n- `time_range_days`: Content range of `30`, `90`, or `180` days; only applies to content search.\n- `page`: Page number starting from 1.\n- `sort_field`: Sort field; default `score`.\n- `sort_type`: `1`=ascending, `2`=descending.\n\n### Cooperation and match parameters:\n- `task_category`: Cooperation target or task category.\n- `marketing_target`: Marketing objective.\n- `first_industry_id`: First-level industry ID; `0` means unrestricted.\n- `author_list_id`: Featured creator-list ID.\n- `tag`: Creator-category IDs, comma-separated.\n- `persona_tags`: Persona/education/certification/style IDs. Commas mean OR within a group;\n  semicolons separate groups that must all match.\n- `gender`: Creator gender, `1`=male, `2`=female.\n- `fans_min` / `fans_max`: Follower-count range.\n\n### Performance and price parameters:\n- `expected_play_min` / `expected_play_max`: Expected-play range.\n- `cpm_min` / `cpm_max`: Expected cost-per-thousand-play range.\n- `cpe_min` / `cpe_max`: Expected cost-per-engagement range.\n- `interact_rate_min` / `inter...",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/search_creator_api_v1_douyin_xingtu_v2_search_creator_get",
        categories: ["douyin"],
    },
    request: { method: "GET", path: "/api/v1/douyin/xingtu_v2/search_creator" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
