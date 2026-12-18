// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou Web: Generate share short URL",
        summary: "Generate share short URL",
        description:
            "### Purpose:\n- Generate share short URL\n### Parameters:\n- photo_id: Photo ID\n### Returns:\n- Short URL",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-Web-API/generate_share_short_url_api_v1_kuaishou_web_generate_share_short_url_get",
        categories: ["kuaishou"],
    },
    request: {
        method: "GET",
        path: "/api/v1/kuaishou/web/generate_share_short_url",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
