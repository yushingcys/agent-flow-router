// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub PiPiXia App: Search API",
        summary: "Search API",
        description:
            "### Purpose:\n- Search API, support search user, post, etc.\n### Parameters:\n- keyword: Search keyword.\n- offset: Page cursor, default is 0, get the corresponding value from the `offset` Key in the previous page.\n- search_type: Search type, available values are as follows:\n    - 1: Comprehensive\n    - 8: Hot\n    - 9: Fresh\n    - 2: Video\n    - 3: Photo\n    - 4: User\n    - 5: Hashtag\n### Return:\n- Search result",
        docsUrl:
            "https://api.tikhub.io/#/PiPiXia-App-API/fetch_search_api_v1_pipixia_app_fetch_search_get",
        categories: ["pipixia"],
    },
    request: { method: "GET", path: "/api/v1/pipixia/app/fetch_search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
