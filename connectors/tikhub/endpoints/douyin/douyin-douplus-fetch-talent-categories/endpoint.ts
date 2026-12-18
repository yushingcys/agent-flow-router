// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin DouPlus: Get talent categories",
        summary: "Get talent categories",
        description:
            "### Purpose:\n- Get the DOU+ talent category list; a category name can be used as the `name` of the talent search endpoint\n### Return:\n- Talent category list",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-DouPlus-API/fetch_talent_categories_api_v1_douyin_douplus_fetch_talent_categories_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/douplus/fetch_talent_categories",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
