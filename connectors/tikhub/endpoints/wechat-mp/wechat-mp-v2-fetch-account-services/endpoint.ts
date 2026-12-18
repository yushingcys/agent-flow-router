// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub WeChat Media Platform V2: 获取公众号服务/自定义菜单/Get WeChat MP Account Services & Custom Menu",
        summary:
            "获取公众号服务/自定义菜单/Get WeChat MP Account Services & Custom Menu",
        description:
            "### Purpose:\n- Pass a `gh_username` to get the custom menu / service entries at the bottom of the official account. Accounts without a custom menu return an empty menu.\n- Price: $0.01 per request\n- ⏱️ Due to WeChat server latency, this endpoint responds slowly; please set your client request timeout to 30 seconds — a timeout that is too small may result in being billed without receiving the response.\n### Parameters:\n- username: Official account `gh_username` (`gh_…`). E.g. `gh_363b924965e9`\n- raw: Optional, default True. True=raw; False=simplified parsing.\n### Return:\n- Custom menu / service entries of the official account\n\n### Response structure & JSON Path:\n#### `raw=false` (simplified, snake_case):\n- Account username: `$.data.biz_username`\n- Menu item list (`[]` when no menu): `$.data.menu[]` — each item is a menu button (name / type / sub-menu / jump); the array is empty for accounts without a custom menu.\n#### `raw=true` (raw, default for this endpoint):\n- `data` is the full raw menu structure. Accounts without a configured menu return an empty object `{}`.\n- The simplified `menu[]` is extracted from this raw structure.",
        docsUrl:
            "https://api.tikhub.io/#/WeChat-Media-Platform-V2-API/fetch_account_services_api_v1_wechat_mp_v2_fetch_account_services_post",
        categories: ["wechat"],
    },
    request: {
        method: "POST",
        path: "/api/v1/wechat_mp/v2/fetch_account_services",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
