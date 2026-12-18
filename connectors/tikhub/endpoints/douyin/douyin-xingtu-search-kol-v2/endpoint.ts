// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu: Search Kol Advanced V2",
        summary: "Search Kol Advanced V2",
        description:
            "### Purpose:\n- Advanced Search Kol V2, supports follower range and content tag filtering\n- The interface data is requested using an enterprise account, which is more expensive.\n- Price: 0.02$ / time\n### Parameters:\n- keyword: Keyword\n- followerRange (optional): Follower range, format: min-max\n    - Example: 10-100 indicates follower range between 100,000 and 1,000,000\n    - Do not pass this parameter to not limit the follower range\n- contentTag (optional): Content tag, supports the following formats:\n    - tag-{id}: First-level tag, e.g., tag-1 (Beauty)\n    - tag_level_two-{id}: Second-level tag, e.g., tag_level_two-7 (Outfit)\n    - Refer to the contentTag mapping table in the documentation\n    - Do not pass this parameter to not limit content tags\n### Return:\n- Kol List (with advanced filtering)",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-API/search_kol_v2_api_v1_douyin_xingtu_search_kol_v2_get",
        categories: ["douyin"],
    },
    request: { method: "GET", path: "/api/v1/douyin/xingtu/search_kol_v2" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
