// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get hot trend words",
        summary: "Get hot trend words",
        description:
            '### Purpose:\n- Get hot trend words suggested in the keyword index search box, used as input\n  suggestions for keyword index analysis\n- Note: This is NOT the real-time hot topic leaderboard. For real-time and\n  rocketing hot topics use fetch_current_hot_topic\n### Parameters:\n- app_name: Platform, aweme=Douyin, toutiao=Toutiao (toutiao currently returns empty)\n- type: Word type, 0=search words (plain words, id is always "0"),\n    1=content words (with topic id)\n### Return:\n- update_time: Data update date (updated daily, not real-time)\n- trend_words: Word list with id and word',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_hot_trend_word_api_v1_douyin_index_fetch_hot_trend_word_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/index/fetch_hot_trend_word",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
