// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou Web: Fetch user ID",
        summary: "Fetch user ID",
        description:
            "### Purpose:\n- Fetch user ID via user share link\n### Parameters:\n- share_link: User share link\n### Returns:\n- User ID",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-Web-API/fetch_get_user_id_api_v1_kuaishou_web_fetch_get_user_id_get",
        categories: ["kuaishou"],
    },
    request: { method: "GET", path: "/api/v1/kuaishou/web/fetch_get_user_id" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
