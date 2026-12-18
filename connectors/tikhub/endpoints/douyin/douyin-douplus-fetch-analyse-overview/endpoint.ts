// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin DouPlus: 投放数据概览(账号/视频/直播)/Delivery analysis overview",
        summary: "投放数据概览(账号/视频/直播)/Delivery analysis overview",
        description:
            "### Purpose:\n- DOU+ delivery analysis overview for account / video / live (query.analysisType: 1=account, 2=video, 3=live)\n- Filter by account, delivery status, target and time range\n- **Requires a valid www.douyin.com web Cookie**\n### Parameters (query passthrough, key fields):\n- startTime / endTime: second timestamp strings (period)\n- analysisType: 1=account, 2=video, 3=live\n- authorSecIdList: list of account sec_uid (empty = all)\n- statusList: delivery status filter (empty = all)\n- metrics: requested metrics\n### Return:\n- Overview statistics",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-DouPlus-API/fetch_analyse_overview_api_v1_douyin_douplus_fetch_analyse_overview_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/douplus/fetch_analyse_overview",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
