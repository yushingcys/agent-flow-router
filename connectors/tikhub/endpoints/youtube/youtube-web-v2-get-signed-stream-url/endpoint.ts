// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web V2: Get signed video stream URL",
        summary: "Get signed video stream URL",
        description:
            "### Purpose:\n- Get a signed playback URL for a specific itag\n- Use with get_video_streams endpoint: first get all formats, then select itag to get playback URL\n\n### Proxy requirements:\n- **You do not need to configure or provide a proxy to call this endpoint.** It\n  does not accept `proxy_url` or let you choose the public exit for the signed URL.\n- A signed URL is not guaranteed to download from every network; a different\n  downloader exit may receive 403. **Prefer get_video_streams_v3** when using\n  your own download proxy.\n- For V3, prefer a **US residential proxy** with a fixed exit or sticky session,\n  or a static residential/ISP proxy with a fixed public exit. Datacenter proxies\n  are not the first choice. The US is not mandatory: choose a region where the\n  video is available and keep the same actual exit for retrieval and download.\n\n### Parameters:\n- video_id: Video ID (recommended)\n- video_url: Full video URL (optional)\n- itag: Format identifier, selected from formats list returned by get_video_streams\n\n### Returns:\n- itag: Format identifier\n- url: Signed playback URL (download from another public exit is not guaranteed)\n- expires_in_seconds: URL validity period (typically 6 hours = 21600 seconds)\n\n### Notes:\n- Playback URLs expire after approximately 6 hours, need to regenerate after expiration\n- URL length is long (approximately 1000-2000 characters)\n- Some videos may have regional restrictions",
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_signed_stream_url_api_v1_youtube_web_v2_get_signed_stream_url_get",
        categories: ["youtube"],
    },
    request: {
        method: "GET",
        path: "/api/v1/youtube/web_v2/get_signed_stream_url",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
