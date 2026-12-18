// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V1: Get post by URL V2",
        summary: "Get post by URL V2",
        description:
            "### Purpose:\n- Get single post details by URL V2 - Data is not as complete as V1, but faster. Recommended for downloading large number of posts.\n### Parameters:\n- post_url: Post URL\n### Return:\n- Post details object with media, likes, comments etc.",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V1-API/fetch_post_by_url_v2_api_v1_instagram_v1_fetch_post_by_url_v2_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v1/fetch_post_by_url_v2",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
