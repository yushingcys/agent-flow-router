// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Get the guest Cookie of Douyin Web",
        summary: "Get the guest Cookie of Douyin Web",
        description:
            "### Purpose:\n- Get the guest Cookie of Douyin Web\n- Can be used to crawl data of Douyin Web, such as user videos, mix videos, etc.\n- Can fix identity to avoid duplicate data for some interfaces.\n- Please note: Guest Cookie cannot crawl all data, there are certain restrictions.\n- Can be used with open source projects to implement data crawling of Douyin Web using this interface.\n### Parameters:\n- user_agent: User browser agent\n### Return:\n- Guest Cookie",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_douyin_web_guest_cookie_api_v1_douyin_web_fetch_douyin_web_guest_cookie_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/web/fetch_douyin_web_guest_cookie",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
