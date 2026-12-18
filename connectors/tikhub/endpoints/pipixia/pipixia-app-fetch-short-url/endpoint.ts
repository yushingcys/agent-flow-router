// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub PiPiXia App: Generate short URL",
        summary: "Generate short URL",
        description:
            "### Purpose:\n- Generate short URL.\n### Parameters:\n- original_url: Original URL, can be any link.\n### Return:\n- Short URL",
        docsUrl:
            "https://api.tikhub.io/#/PiPiXia-App-API/fetch_short_url_api_v1_pipixia_app_fetch_short_url_get",
        categories: ["pipixia"],
    },
    request: { method: "GET", path: "/api/v1/pipixia/app/fetch_short_url" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
