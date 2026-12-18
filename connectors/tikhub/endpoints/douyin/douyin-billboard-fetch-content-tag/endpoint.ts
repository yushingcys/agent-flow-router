// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Billboard: Fetch vertical content tags",
        summary: "Fetch vertical content tags",
        description:
            '### Purpose:\n- Get vertical content tags\n### Parameters:\n- None\n### Return:\n- Vertical content tags\n### Note:\n- This interface is used to obtain vertical content tags, used to construct the tags/query_tag parameters\n### Example:\nGiven the top-level vertical content tag `Food`, its top-level vertical id is `628`; `Food`\'s sub-vertical tag `Wine Tasting`, its sub-vertical id is `62802`.\nThen the constructed tag query parameter is `{"value": 628, "children": [{"value": 62802}]}`\n\nIf you need multiple sub-vertical tags, all food sub-vertical tags are `{"value":628,"children":[{"value":62808},{"value":62804},{"value":62806},{"value":62803},{"value":62802},{"value":62801},{"value":62811},{"value":62807},{"value":62805},{"value":62810}]}`',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Billboard-API/fetch_content_tag_api_v1_douyin_billboard_fetch_content_tag_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/billboard/fetch_content_tag",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
