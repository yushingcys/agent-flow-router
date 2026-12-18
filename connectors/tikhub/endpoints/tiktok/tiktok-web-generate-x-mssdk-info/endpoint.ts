// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Generate X-Mssdk-Info",
        summary: "Generate X-Mssdk-Info",
        description:
            "### Purpose:\n- Generate X-Mssdk-Info and X-Mssdk-RC, used for TikTok Web device registration, login, and other scenarios\n### Parameters:\n- user_agent (str, optional): User-Agent string, currently not supported for customization, defaults to a fixed value\n### Return:\n- X-Mssdk-Info: Generated signing information\n- X-Mssdk-RC: Generated RC value\n- user_agent: The User-Agent string used\n- version: The webmssdk version used for signing",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/generate_x_mssdk_info_api_v1_tiktok_web_generate_x_mssdk_info_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/web/generate_x_mssdk_info",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
