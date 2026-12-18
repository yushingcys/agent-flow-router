// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub PiPiXia App: Get home short drama feed",
        summary: "Get home short drama feed",
        description:
            "### Purpose:\n- Get home short drama feed data.\n### Parameters:\n- page: Page number, default is 1, add 1 for each page.\n### Return:\n- Home short drama feed data",
        docsUrl:
            "https://api.tikhub.io/#/PiPiXia-App-API/fetch_home_short_drama_feed_api_v1_pipixia_app_fetch_home_short_drama_feed_get",
        categories: ["pipixia"],
    },
    request: {
        method: "GET",
        path: "/api/v1/pipixia/app/fetch_home_short_drama_feed",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
