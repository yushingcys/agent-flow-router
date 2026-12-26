// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get live-streaming guilds",
        summary: "Get live-streaming guilds",
        description:
            "### Purpose:\n- Retrieve live-streaming guilds available as marketplace filters.\n\n### Parameters:\n- `name`: Optional partial guild name. An empty string returns all available results.\n\n### Returns:\n- Live guild IDs, names, and display information.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/live_guild_drop_api_v1_bilibili_huahuo_live_guild_drop_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/huahuo/live_guild_drop" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
