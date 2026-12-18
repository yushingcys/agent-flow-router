// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Reddit APP: Fetch User Public Trophies",
        summary: "Fetch User Public Trophies",
        description:
            "### Purpose:\n- Fetch public trophies/achievements list of a specified Reddit user\n### Parameters:\n- username: Reddit username (without u/ prefix)\n### Returns:\n- JSON data of user trophies containing:\n  - Trophy list\n  - Detailed information for each trophy:\n    - Trophy name\n    - Trophy description\n    - Trophy icon URL\n    - Award date\n  - Special badges and achievements",
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_user_trophies_api_v1_reddit_app_fetch_user_trophies_get",
        categories: ["reddit"],
    },
    request: { method: "GET", path: "/api/v1/reddit/app/fetch_user_trophies" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
