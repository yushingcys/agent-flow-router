// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web V2: Get channel URL from channel ID",
        summary: "Get channel URL from channel ID",
        description:
            "### Purpose:\n- Convert YouTube channel ID to channel handle (@username)\n- Reverse operation of get_channel_id endpoint\n\n### Parameters:\n- channel_id: Channel ID (e.g., UCeu6U67OzJhV1KwBansH3Dg)\n\n### Returns:\n- channel_id: Channel ID\n- handle: Channel handle (e.g., CozyCraftYT)\n- title: Channel name\n- channel_url: Standard channel URL (/channel/ format)\n- vanity_url: Vanity URL (/@username format)\n\n### Use Cases:\n- When you have channel ID but need @username format URL\n- When you need to display user-friendly channel links",
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_channel_url_api_v1_youtube_web_v2_get_channel_url_get",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/api/v1/youtube/web_v2/get_channel_url" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
