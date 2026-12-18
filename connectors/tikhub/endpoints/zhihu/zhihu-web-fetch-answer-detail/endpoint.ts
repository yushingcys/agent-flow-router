// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu Answer Detail",
        summary: "Get Zhihu Answer Detail",
        description:
            "### Purpose:\n- Get a single Zhihu answer's detail (content / stats / author / question, etc.)\n### Parameters:\n- answer_id: Answer ID (the numeric id in the page URL .../answer/{answer_id})\n### Returns:\n- Zhihu Answer Detail",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_answer_detail_api_v1_zhihu_web_fetch_answer_detail_get",
        categories: ["zhihu"],
    },
    request: { method: "GET", path: "/api/v1/zhihu/web/fetch_answer_detail" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
