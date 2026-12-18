// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Ranking List Data",
        summary: "Get Ranking List Data",
        description:
            "### Purpose:\n- Get XingTu creator business ranking list data\n- qualifier can be obtained from `get_ranking_list_catalog` API\n- Price: 0.002$ / time\n### Parameters:\n- code: Ranking type code\n    - Video business ranking: 1=Brand Premium, 2=A3 Seeding, 3=Search After Watch, 4=E-commerce, 5=Ad Flow, 6=High Potential\n    - Video content ranking: 17=Follower Growth Dark Horse, 18=Top Must-Pick\n    - Live streamer type: 23=Game Streamer, 30=Other Streamer, 37=E-commerce Streamer (version=base)\n    - Live ranking type: 23=Game Brand Premium, 24=Non-game Brand Premium, 25=Component Click, 26=Download Conversion, 27=Lead Collection, 28=Ad Flow, 29=High Potential\n- qualifier: Category qualifier_id from `get_ranking_list_catalog`\n- version: `flow_split`=default for video rankings, `base`=commonly used for live rankings\n- period: 7=weekly, 30=monthly\n- date: Date, format YYYYMMDD\n### Return:\n- Creator business ranking data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_ranking_list_data_api_v1_douyin_xingtu_v2_get_ranking_list_data_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_ranking_list_data",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
