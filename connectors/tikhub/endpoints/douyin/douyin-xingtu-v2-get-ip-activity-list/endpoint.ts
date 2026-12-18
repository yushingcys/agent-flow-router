// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get IP Activity List",
        summary: "Get IP Activity List",
        description:
            '### Purpose:\n- Get XingTu IP calendar activity list\n- Price: 0.002$ / time\n### Parameters:\n- query_start_time: Query start timestamp, e.g. `1767196800`\n- query_end_time: Query end timestamp, e.g. `1774972799`\n- industry_id_list (optional): Industry ID list from `get_ip_activity_industry_list`\n    - Example: `["1930"]`=Beauty, `["1901"]`=3C & Electronics, `["1903"]`=Food & Beverage\n- category_list (optional): IP category list\n    - 1=XingTu Big Event, 2=E-commerce Node, 3=Emotion Node, 4=Creative Marketing, 5=Industry Activity\n- status_list (optional): IP status list\n    - 40=Preparing, 50=Recruiting, 30=Resources Online, 20=Ended\n### Return:\n- IP calendar activity list data',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_ip_activity_list_api_v1_douyin_xingtu_v2_get_ip_activity_list_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/xingtu_v2/get_ip_activity_list",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
