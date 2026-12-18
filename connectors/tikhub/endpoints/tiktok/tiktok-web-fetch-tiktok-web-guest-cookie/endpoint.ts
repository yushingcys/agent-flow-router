// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Get the guest Cookie",
        summary: "Get the guest Cookie",
        description:
            "### Purpose:\n- Get the guest Cookie of TikTok Web\n- Can be used to crawl data of TikTok Web, such as user videos, mix videos, etc.\n- Can fix identity to avoid duplicate data for some interfaces.\n- Please note: Guest Cookie cannot crawl all data, there are certain restrictions.\n- Can be used with open source projects to implement data crawling of TikTok Web using this interface.\n### Parameters:\n- user_agent: User browser agent\n### Return:\n- Guest Cookie",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_tiktok_web_guest_cookie_api_v1_tiktok_web_fetch_tiktok_web_guest_cookie_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/web/fetch_tiktok_web_guest_cookie",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
