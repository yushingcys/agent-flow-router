// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: Search image",
        summary: "Search image",
        description:
            "### Purpose:\n- Search image posts by keyword, with cursor pagination.\n### Parameters:\n- keyword: Search keyword\n- pcursor: Cursor, empty for first page\n### Returns:\n- Image search results",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/search_image_api_v1_kuaishou_app_search_image_get",
        categories: ["kuaishou"],
    },
    request: { method: "GET", path: "/api/v1/kuaishou/app/search_image" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
