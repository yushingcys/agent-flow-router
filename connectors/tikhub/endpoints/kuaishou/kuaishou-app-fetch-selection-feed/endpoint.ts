// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: 精选/推荐Feed流/Selection feed",
        summary: "精选/推荐Feed流/Selection feed",
        description:
            '### Purpose:\n- Fetch the "Selection / Recommended" feed of the App home page.\n- The feed has no cursor pagination; call again for more content.\n### Returns:\n- Recommended feed data',
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/fetch_selection_feed_api_v1_kuaishou_app_fetch_selection_feed_get",
        categories: ["kuaishou"],
    },
    request: {
        method: "GET",
        path: "/api/v1/kuaishou/app/fetch_selection_feed",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
