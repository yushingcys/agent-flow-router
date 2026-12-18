// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Billboard: Fetch hot challenge list",
        summary: "Fetch hot challenge list",
        description:
            "### Purpose:\n- Get the challenge list\n### Parameters:\n- page: Page number\n- page_size: Number of items per page\n- keyword: Hot search term\n### Return:\n- Challenge list",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Billboard-API/fetch_hot_challenge_list_api_v1_douyin_billboard_fetch_hot_challenge_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/billboard/fetch_hot_challenge_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
