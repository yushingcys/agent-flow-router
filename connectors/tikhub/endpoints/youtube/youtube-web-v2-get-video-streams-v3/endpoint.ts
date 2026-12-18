// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub YouTube Web V2: Recommended: download URLs with your fixed-exit proxy",
        summary: "Recommended: download URLs with your fixed-exit proxy",
        description:
            "### Purpose and request\nGet selected video/audio download URLs, format metadata and expiration times.\nThis endpoint does not return media files or merge audio and video.\nSend a POST JSON body over HTTPS with `Authorization: Bearer <API_TOKEN>`.\nNever put proxy credentials in URL query parameters.\n\n### Proxy requirements (recommended download endpoint)\n- **Provide `proxy_url` in the JSON body.** The client does not need to route its\n  TikHub API call through that proxy. The media downloader must use the same proxy\n  session and actual public exit IP used for this request.\n- Prefer a **US residential proxy with a fixed exit or sticky session**. A static\n  residential/ISP proxy with a fixed public exit is also suitable. Datacenter\n  proxies are not the first choice; use one only after confirming that the video\n  is accessible and the exit remains stable.\n- **The US is a starting point, not a required country.** For a region-limited\n  video, choose a country/region where it is available and keep the same actual\n  public exit throughout URL retrieval and download.\n\n### Parameters\n- `video_id`: required, an 11-character YouTube video ID.\n- `proxy_url`: required, `http://USERNAME:PASSWORD@PUBLIC_HOST:PORT`.\n  Only HTTP proxies are supported; media destinations use HTTPS.\n  URL-encode reserved characters in credentials. Private, loopback and link-local\n  destinations are not allowed. Supply a fixed public exit or a fully configured sticky session.\n  Selecting a country alone does ...",
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_video_streams_v3_api_v1_youtube_web_v2_get_video_streams_v3_post",
        categories: ["youtube"],
    },
    request: {
        method: "POST",
        path: "/api/v1/youtube/web_v2/get_video_streams_v3",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.003 },
        },
    },
});
