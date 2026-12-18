// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Get content translation data",
        summary: "Get content translation data",
        description:
            "### Purpose:\n- Get content translation data\n### Parameters:\n- trg_lang: Target language\n    - zh-Hans: Simplified Chinese\n    - zh-Hant: Traditional Chinese\n    - en: English\n    - ja: Japanese\n    - ko: Korean\n    - fr: French\n    - de: German\n    - ru: Russian\n    - es: Spanish\n    - pt: Portuguese\n    - vi: Vietnamese\n    - th: Thai\n    - id: Indonesian\n    - ar: Arabic\n    - it: Italian\n    - tr: Turkish\n    - he: Hebrew\n    - pl: Polish\n    - nl: Dutch\n    - sv: Swedish\n    - da: Danish\n    - fi: Finnish\n    - no: Norwegian\n    - cs: Czech\n    - hu: Hungarian\n- src_content: Source content, that is, the content that needs to be translated, the length does not exceed 5000 characters, if it exceeds 5000 characters, only the first 5000 characters will be translated.\n### Return:\n- Content translation data",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_content_translate_api_v1_tiktok_app_v3_fetch_content_translate_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/app/v3/fetch_content_translate",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
