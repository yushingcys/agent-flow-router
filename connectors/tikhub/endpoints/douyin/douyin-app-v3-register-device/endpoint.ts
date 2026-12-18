// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin App V3: Douyin APP register device",
        summary: "Douyin APP register device",
        description:
            "### Purpose:\n- Register device in Douyin APP, retrieve device information and device cookies.\n\n### Parameters:\n- proxy: Proxy, with http:// or https://, only supports http proxies.\n  - Format: username:password@ip:port\n\n### Return:\n- Device information and device cookies.",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/register_device_api_v1_douyin_app_v3_register_device_get",
        categories: ["douyin"],
    },
    request: { method: "GET", path: "/api/v1/douyin/app/v3/register_device" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
