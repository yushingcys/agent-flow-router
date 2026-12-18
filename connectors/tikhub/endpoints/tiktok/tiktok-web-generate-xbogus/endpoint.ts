// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Generate XBogus",
        summary: "Generate XBogus",
        description:
            "### Purpose:\n- Generate xbogus\n### Parameters:\n- url: Unsigned API URL\n- user_agent: User browser User-Agent\n### Return:\n- xbogus",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/generate_xbogus_api_v1_tiktok_web_generate_xbogus_post",
        categories: ["tiktok"],
    },
    request: { method: "POST", path: "/api/v1/tiktok/web/generate_xbogus" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
