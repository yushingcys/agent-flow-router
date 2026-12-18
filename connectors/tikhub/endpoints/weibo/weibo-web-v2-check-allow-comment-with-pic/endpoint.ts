// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Weibo Web V2: Check if Weibo allows image comments",
        summary: "Check if Weibo allows image comments",
        description:
            "### Purpose:\n- Check if a specific Weibo post allows image comments.\n### Parameters:\n- id: Weibo post ID (required)\n### Return:\n- result: true means image comments allowed, false means not allowed\n### Note:\n- Different posts may have different image comment permissions",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/check_allow_comment_with_pic_api_v1_weibo_web_v2_check_allow_comment_with_pic_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/web_v2/check_allow_comment_with_pic",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
