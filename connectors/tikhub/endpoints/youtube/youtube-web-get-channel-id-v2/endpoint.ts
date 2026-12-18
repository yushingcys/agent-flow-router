// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web: Get channel ID from URL V2",
        summary: "Get channel ID from URL V2",
        description:
            "### Purpose:\n- Convert YouTube channel URL to channel ID.\n- Supports multiple URL formats including @username, /channel/, /c/, /user/ formats.\n### Parameters:\n- channel_url: Channel URL.\n### Returns:\n- channel_id: Channel ID (e.g., UCeu6U67OzJhV1KwBansH3Dg)\n- channel_url: Normalized channel URL\n- source: Data source (url_parse means parsed from URL directly, page_parse means parsed from page)",
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-API/get_channel_id_v2_api_v1_youtube_web_get_channel_id_v2_get",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/api/v1/youtube/web/get_channel_id_v2" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
