// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Bilibili Huahuo: Get creator representative videos",
        summary: "Get creator representative videos",
        description:
            "### Purpose:\n- Retrieve a creator's representative personal or sponsored videos to\n  assess content quality and commercial experience.\n\n### Parameters:\n- `upper_mid`: Required creator UID.\n- `type`: Video type: `1` personal work or `2` commercial work. Defaults to `2`.\n\n### Returns:\n- Representative videos with identifiers, titles, covers, duration, view\n  counts, and highlight labels.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/upper_representative_api_v1_bilibili_huahuo_upper_representative_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/upper_representative",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
