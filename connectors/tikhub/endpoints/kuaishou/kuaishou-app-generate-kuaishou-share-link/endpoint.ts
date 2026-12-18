// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: Generate Kuaishou share link",
        summary: "Generate Kuaishou share link",
        description:
            "### Purpose:\n- Generate Kuaishou share link\n### Parameters:\n- photo_id: Photo ID\n### Returns:\n- Share link",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/generate_kuaishou_share_link_api_v1_kuaishou_app_generate_kuaishou_share_link_get",
        categories: ["kuaishou"],
    },
    request: {
        method: "GET",
        path: "/api/v1/kuaishou/app/generate_kuaishou_share_link",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
