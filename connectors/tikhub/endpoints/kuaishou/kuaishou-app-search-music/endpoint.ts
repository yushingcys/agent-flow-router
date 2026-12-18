// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: Search music",
        summary: "Search music",
        description:
            "### Purpose:\n- Search music by keyword (song / artist), with cursor pagination.\n### Parameters:\n- keyword: Song / artist / keyword\n- pcursor: Cursor, empty for first page\n### Returns:\n- Music search results",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/search_music_api_v1_kuaishou_app_search_music_get",
        categories: ["kuaishou"],
    },
    request: { method: "GET", path: "/api/v1/kuaishou/app/search_music" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
