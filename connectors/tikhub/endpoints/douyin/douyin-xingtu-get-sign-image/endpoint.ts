// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu: Get Sign Image",
        summary: "Get Sign Image",
        description:
            "### Purpose:\n- Parse encrypted XingTu image and get accessible image URL\n- Price: 0.001$ / time\n### Parameters:\n- uri: Image URI, usually obtained from other XingTu API responses\n    - Example: `tos-cn-i-0813c000-ce/oMKzDA3A9QGAuebfsDIAwlDoAfCFEEzSEw8FQZ`\n- durationTS: Duration in seconds, default 86400 (24 hours)\n- format: Image format, default webp, supports: webp, jpg, png, etc.\n### Return:\n- Parsed image data with accessible image URL",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-API/get_sign_image_api_v1_douyin_xingtu_get_sign_image_get",
        categories: ["douyin"],
    },
    request: { method: "GET", path: "/api/v1/douyin/xingtu/get_sign_image" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
