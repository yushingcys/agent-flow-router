// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu User Pins",
        summary: "Get Zhihu User Pins",
        description:
            "### Purpose:\n- Get a Zhihu user's pins (moments) list\n### Parameters:\n- user_url_token: User ID\n- offset: Offset\n- limit: Number of pins per page\n### Returns:\n- Zhihu User Pins",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_user_pins_api_v1_zhihu_web_fetch_user_pins_get",
        categories: ["zhihu"],
    },
    request: { method: "GET", path: "/api/v1/zhihu/web/fetch_user_pins" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
