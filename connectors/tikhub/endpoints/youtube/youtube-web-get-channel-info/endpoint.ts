// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web: Get channel information",
        summary: "Get channel information",
        description:
            "### Purpose:\n- Get channel information.\n### Parameters:\n- channel_id: Channel ID.\n### Returns:\n- Channel information.",
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-API/get_channel_info_api_v1_youtube_web_get_channel_info_get",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/api/v1/youtube/web/get_channel_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
