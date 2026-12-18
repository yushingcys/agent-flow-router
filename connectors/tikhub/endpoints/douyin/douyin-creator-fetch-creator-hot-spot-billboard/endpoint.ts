// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Creator: Get creator hot spot billboard",
        summary: "Get creator hot spot billboard",
        description:
            "### Purpose:\n- Get Douyin creator hot spot billboard data\n### Parameters:\n- billboard_tag: Hot spot tag - multiple tags separated by comma\n    Available values:\n    - Platform Features: 1004,1000,1002,1003,1001\n    - Topic Interaction: 20001,20006,20000,20003,20005,20002,20\n    - Entertainment: 2007,2000,2011,2012,2009,2010,2004,2005,2003,2008,2001,2002,2006\n    - Society: 4005,4006,4007,4003,4004,4000\n    - Anime: 13000\n    - Transportation: 23000\n    - Parenting: 19000\n    - Sports: 5002,5000,5001\n    - Military: 21000\n    - Drama: 18000\n    - Animals & Pets: 8000\n    - Weather: 22001,22002\n    - Talent Show: 17000\n    - Culture & Education: 14000\n    - Travel: 10000\n    - Fashion: 16000\n    - Politics: 3000,3001,3002\n    - Campus: 15000\n    - Automotive: 11000\n    - Gaming: 12000,12001\n    - Technology: 6000\n    - Food: 9000\n    - Finance: 7000\n- hot_search_type: Hot search type\n    - 1: Hot Spot Overall Ranking\n    - 2: Local Hot Spot Ranking\n    - 3: Rising Hot Spot Ranking\n- city_code: City code - required when hot_search_type=2\n### Return:\n- Creator hot spot billboard data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Creator-API/fetch_creator_hot_spot_billboard_api_v1_douyin_creator_fetch_creator_hot_spot_billboard_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/creator/fetch_creator_hot_spot_billboard",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
