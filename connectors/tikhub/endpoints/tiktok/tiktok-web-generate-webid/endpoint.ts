// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Generate web_id",
        summary: "Generate web_id",
        description:
            "### Purpose:\n- Generate TikTok web_id (device_id in Web API request parameters)\n### Parameters:\n- cookie: Custom cookie (must contain odin_tt), uses default if not provided\n- user_agent: User agent string\n- url: Request source URL\n- referer: Referrer page\n- user_unique_id: User unique ID (optional)\n- app_id: Application ID, default 1988, represents TikTok Web app\n### Return:\n- web_id: Generated web_id\n- e: Error code (0 means success)\n- ssid: Session ID",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/generate_webid_api_v1_tiktok_web_generate_webid_get",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/api/v1/tiktok/web/generate_webid" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
