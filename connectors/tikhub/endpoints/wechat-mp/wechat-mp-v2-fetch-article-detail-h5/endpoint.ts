// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub WeChat Media Platform V2: Get WeChat MP Article Detail (H5, Recommended)",
        summary: "Get WeChat MP Article Detail (H5, Recommended)",
        description:
            "### Purpose:\n- Fetch WeChat MP article detail via the H5 channel. **Recommended by default**: the body is\n  more reliable and the field coverage is the widest.\n- Independent from `/fetch_article_detail`; neither falls back to the other.\n- Price: 0.01$/request\n### Parameters:\n- url: WeChat MP article URL.\n- raw: Optional, default True. True = extra meta fields; False = core fields only.\n  Top-level shape is identical either way.\n### Returns:\n- Article detail (title / author / cover / publish time / album / tags / images ...)",
        docsUrl:
            "https://api.tikhub.io/#/WeChat-Media-Platform-V2-API/fetch_article_detail_h5_api_v1_wechat_mp_v2_fetch_article_detail_h5_post",
        categories: ["wechat"],
    },
    request: {
        method: "POST",
        path: "/api/v1/wechat_mp/v2/fetch_article_detail_h5",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
