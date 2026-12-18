// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web: Get channel ID",
        summary: "Get channel ID",
        description:
            "### Purpose:\n- Get channel ID.\n### Parameters:\n- channel_name: Channel name.\n### Returns:\n- Channel ID.",
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-API/get_channel_id_api_v1_youtube_web_get_channel_id_get",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/api/v1/youtube/web/get_channel_id" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
