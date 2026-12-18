// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Creator: Get Creator Account Health Status",
        summary: "Get Creator Account Health Status",
        description:
            "### Purpose:\n- Retrieve the health status of a TikTok Shop creator account, including the health score over the past 90 days and the current number of accumulated violation points.\n- About violation points:\n    - Violation points are key metrics used by TikTok to measure the health of a creator account.\n    - Higher violation points indicate worse account health, and may lead to restrictions such as reduced exposure, suspension, or account bans.\n    - Violation points directly impact the account’s visibility and recommendation on the platform.\n\n### Punishment Levels for Accumulated Violation Points:\n| Score Range | Punishment Measures                                       | Duration         |\n| ----------- | ---------------------------------------------------------- | ---------------- |\n| 9-11        | Warning                                                     | None             |\n| 12-14       | E-commerce permissions suspended (video, live, product showcase) | 24 hours         |\n| 15-17       | E-commerce permissions suspended                           | 48 hours         |\n| 18-20       | E-commerce permissions suspended                           | 72 hours         |\n| 21-23       | E-commerce permissions suspended                           | 1 week           |\n| 24+         | Permanent removal of e-commerce permissions and banning of TikTok Shop creator account | Permanently disabled |\n\n### Notes:\n- This API is only applicable to TikTok Shop creator accounts.\n\n### Para...",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Creator-API/get_account_health_status_api_v1_tiktok_creator_get_account_health_status_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/creator/get_account_health_status",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
