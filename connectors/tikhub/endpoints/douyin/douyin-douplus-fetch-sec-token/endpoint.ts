// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin DouPlus: Get DOU+ sec_token for POST requests",
        summary: "Get DOU+ sec_token for POST requests",
        description:
            "### Purpose:\n- Get the sec_token required by DOU+ authenticated POST endpoints (e.g. cost estimation)\n- **Requires a valid www.douyin.com web Cookie**\n### Parameters:\n- cookie: User's www.douyin.com web Cookie (required)\n### Return:\n- Data containing the sec_token, used for subsequent DOU+ authenticated POST endpoints",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-DouPlus-API/fetch_sec_token_api_v1_douyin_douplus_fetch_sec_token_post",
        categories: ["douyin"],
    },
    request: { method: "POST", path: "/api/v1/douyin/douplus/fetch_sec_token" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
