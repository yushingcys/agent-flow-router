// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu Web V3: Fetch note detail",
        summary: "Fetch note detail",
        description:
            "### Purpose:\n- Get note detail (image/video)\n### API Priority:\n- Xiaohongshu API priority: `App V2` > `App` > `Web V3 (this)` > `Web V2` > `Web`\n### Parameters:\n- note_id: Note ID, can be obtained from the sharing link of Xiaohongshu\n- xsec_token: Security token, can be obtained from the sharing link of Xiaohongshu\n### Return:\n- Note detail data",
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-Web-V3-API/fetch_note_detail_api_v1_xiaohongshu_web_v3_fetch_note_detail_get",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/xiaohongshu/web_v3/fetch_note_detail",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
