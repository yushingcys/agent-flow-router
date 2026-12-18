// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub PiPiXia App: Get home feed",
        summary: "Get home feed",
        description:
            "### Purpose:\n- Get home feed data.\n### Parameters:\n- cursor: Page cursor, default is 0, get the corresponding value from the `loadmore_cursor` Key in the previous page.\n### Return:\n- Home feed data",
        docsUrl:
            "https://api.tikhub.io/#/PiPiXia-App-API/fetch_home_feed_api_v1_pipixia_app_fetch_home_feed_get",
        categories: ["pipixia"],
    },
    request: { method: "GET", path: "/api/v1/pipixia/app/fetch_home_feed" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
