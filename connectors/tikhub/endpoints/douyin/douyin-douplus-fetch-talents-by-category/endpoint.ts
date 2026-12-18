// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin DouPlus: Search talents by category",
        summary: "Search talents by category",
        description:
            "### Purpose:\n- Search & filter DOU+ talents by category\n### Parameters:\n- name: Category name or keyword (from the talent category endpoint); empty for all\n- page: Page index from 0, default 0\n- limit: Page size, default 20\n### Return:\n- Talent list",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-DouPlus-API/fetch_talents_by_category_api_v1_douyin_douplus_fetch_talents_by_category_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/douplus/fetch_talents_by_category",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
