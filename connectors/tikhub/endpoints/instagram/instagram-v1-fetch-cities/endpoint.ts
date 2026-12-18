// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V1: Get cities by country",
        summary: "Get cities by country",
        description:
            "### Purpose:\n- Get cities/regions list of specified country\n### Parameters:\n- country_code: Country code, e.g. US, CN, JP\n- page: Page number, default 1\n### Return:\n- `country_info`: Country info\n- `city_list`: Cities list\n- `next_page`: Next page number",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V1-API/fetch_cities_api_v1_instagram_v1_fetch_cities_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v1/fetch_cities" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
