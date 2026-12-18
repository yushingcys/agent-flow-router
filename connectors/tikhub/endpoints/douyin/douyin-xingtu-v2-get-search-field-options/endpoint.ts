// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Search Field Options",
        summary: "Get Search Field Options",
        description:
            "### Purpose:\n- Get filter option values that vary by cooperation type (task_category), such as\n  fans/audience crowd profiles for the creator marketplace\n- Complements get_author_market_fields (age/gender/region/device); the two together\n  form the complete set of options\n- Price: 0.002$ / time\n### Parameters:\n- platform_source: Platform source, 1=Douyin, 2=Toutiao\n- task_category: Task category, 1=Douyin video, 6=Douyin live, 11=Toutiao article\n### Return:\n- service_options: a map of field name to option list; each value is a JSON string\n  and needs to be parsed by the caller",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_search_field_options_api_v1_douyin_xingtu_v2_get_search_field_options_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_search_field_options",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
